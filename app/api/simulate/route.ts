import { NextResponse } from "next/server";
import { glmChat } from "@/lib/llm-client";
import {
  SimulationResult,
  getCacheKey,
  getCached,
  setCached,
} from "@/lib/simulate-cache";

interface ApiResponse {
  data: SimulationResult | null;
  error: string | null;
}

const SYSTEM_PROMPT = `You generate realistic worked example simulations for experiment-loop optimization.
Output ONLY valid JSON — no markdown fences, no explanation.
Generate domain-appropriate, plausible values. Use plain English throughout — no filenames, no variable names, no CLI terms.
The experiment_rows must have exactly 4 rows.`;

function buildUserPrompt(useCase: string, components: string[]): string {
  const compList = components.join(", ");
  return `Domain: "${useCase || "general business process optimization"}"
Components selected: ${compList}

Generate a SimulationResult JSON with these exact fields:
- drafted_input: a markdown table (2-4 rows, 2-3 columns) showing example input data relevant to this domain
- metric: plain English sentence starting with "We'd watch" describing what improves each experiment in this domain
- experiment_rows: array of 4 objects with { experiment: number (1-4), result: string (a plausible metric value), status: string ("Improved" | "Best so far" | "No change" | "Slightly worse") }
- outcome: a sentence starting with "By experiment" summarising the best result

Return only the JSON object. No markdown. No explanation.`;
}

export async function POST(
  request: Request,
): Promise<NextResponse<ApiResponse>> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    console.error(
      JSON.stringify({
        endpoint: "/api/simulate",
        errorType: "InvalidJSON",
        message: "Invalid JSON body",
        timestamp: new Date().toISOString(),
      }),
    );
    return NextResponse.json(
      { data: null, error: "Invalid JSON body" },
      { status: 400 },
    );
  }

  if (
    !body ||
    typeof body !== "object" ||
    !("components" in body) ||
    !Array.isArray((body as Record<string, unknown>).components)
  ) {
    console.error(
      JSON.stringify({
        endpoint: "/api/simulate",
        errorType: "InvalidRequest",
        message: "components must be an array",
        timestamp: new Date().toISOString(),
      }),
    );
    return NextResponse.json(
      { data: null, error: "components must be an array" },
      { status: 400 },
    );
  }

  const { useCase, components } = body as {
    useCase?: string;
    components: string[];
  };

  // Cache lookup — skip if useCase is null/undefined/empty
  const cacheKey = useCase ? getCacheKey(useCase, components) : null;
  if (cacheKey) {
    const cached = await getCached(cacheKey);
    if (cached) {
      return NextResponse.json({ data: cached, error: null });
    }
  }

  let raw: string;
  try {
    raw = await glmChat(
      [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: buildUserPrompt(useCase ?? "", components) },
      ],
      { maxTokens: 600, timeoutMs: 12000 },
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : "GLM API error";
    console.error(
      JSON.stringify({
        endpoint: "/api/simulate",
        errorType: "GlmApiError",
        message: msg,
        timestamp: new Date().toISOString(),
      }),
    );
    return NextResponse.json({ data: null, error: msg }, { status: 502 });
  }

  try {
    const parsed: SimulationResult = JSON.parse(raw);
    if (cacheKey) {
      setCached(cacheKey, parsed);
    }
    return NextResponse.json({ data: parsed, error: null });
  } catch {
    console.error(
      JSON.stringify({
        endpoint: "/api/simulate",
        errorType: "ParseError",
        message: "Failed to parse simulation JSON",
        timestamp: new Date().toISOString(),
      }),
    );
    return NextResponse.json(
      { data: null, error: "Failed to parse simulation JSON" },
      { status: 502 },
    );
  }
}

