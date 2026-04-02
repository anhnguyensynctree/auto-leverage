// @vitest-environment jsdom
import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import SimulationCard from "@/components/SimulationCard";
import type { SimulationResult } from "@/app/api/simulate/route";

const FIXTURE: SimulationResult = {
  drafted_input:
    "| Session | Items added | Completed |\n|---|---|---|\n| A | 3 | No |\n| B | 5 | Yes |",
  metric:
    "We'd track how many visitors who add items to cart go on to complete their purchase",
  experiment_rows: [
    { experiment: 1, result: "12%", status: "No change" },
    { experiment: 2, result: "15%", status: "Improved" },
    { experiment: 3, result: "21%", status: "Best so far" },
    { experiment: 4, result: "19%", status: "Slightly worse" },
  ],
  outcome:
    "By experiment 3, cart completion reached its best rate of 21% — a 75% lift from the baseline.",
};

describe("SimulationCard", () => {
  it('renders "See it in action" section heading', () => {
    render(<SimulationCard {...FIXTURE} />);
    expect(screen.getByText(/see it in action/i)).toBeInTheDocument();
  });

  it('renders "Example input" sub-section as HTML table, not pre/code', () => {
    render(<SimulationCard {...FIXTURE} />);
    expect(screen.getByText(/example input/i)).toBeInTheDocument();
    expect(document.querySelector("pre")).toBeNull();
    expect(document.querySelector("code")).toBeNull();
    // Table headers from the fixture should be visible
    expect(screen.getByRole("columnheader", { name: /session/i })).toBeInTheDocument();
    expect(screen.getByRole("columnheader", { name: /items added/i })).toBeInTheDocument();
    expect(screen.getByRole("columnheader", { name: /completed/i })).toBeInTheDocument();
  });

  it("renders non-table drafted_input as p not pre", () => {
    const plain = "This is a plain text description with no table syntax.";
    render(<SimulationCard {...FIXTURE} drafted_input={plain} />);
    expect(document.querySelector("pre")).toBeNull();
    expect(document.querySelector("code")).toBeNull();
    expect(screen.getByText(plain)).toBeInTheDocument();
    const pEl = screen.getByText(plain).closest("p");
    expect(pEl).not.toBeNull();
  });

  it('renders "What gets tracked" sub-section with metric', () => {
    render(<SimulationCard {...FIXTURE} />);
    expect(screen.getByText(/what gets tracked/i)).toBeInTheDocument();
    expect(screen.getByText(FIXTURE.metric)).toBeInTheDocument();
  });

  it("renders experiment table with correct columns", () => {
    render(<SimulationCard {...FIXTURE} />);
    expect(
      screen.getByRole("columnheader", { name: /experiment/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("columnheader", { name: /result/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("columnheader", { name: /status/i }),
    ).toBeInTheDocument();
  });

  it("renders all 4 experiment rows", () => {
    render(<SimulationCard {...FIXTURE} />);
    // Two tables: drafted_input (1 header + 2 rows) and experiment (1 header + 4 rows)
    const tables = screen.getAllByRole("table");
    expect(tables).toHaveLength(2);
    // Experiment table is the second one
    const experimentRows = within(tables[1]).getAllByRole("row");
    expect(experimentRows).toHaveLength(5); // 1 header + 4 data rows
  });

  it("renders experiment row data correctly", () => {
    render(<SimulationCard {...FIXTURE} />);
    const tables = screen.getAllByRole("table");
    const experimentTable = tables[1];
    expect(within(experimentTable).getByText("21%")).toBeInTheDocument();
    expect(within(experimentTable).getByText("Best so far")).toBeInTheDocument();
    expect(within(experimentTable).getByText("12%")).toBeInTheDocument();
    expect(within(experimentTable).getByText("No change")).toBeInTheDocument();
  });

  it("renders outcome sentence", () => {
    render(<SimulationCard {...FIXTURE} />);
    expect(screen.getByText(FIXTURE.outcome)).toBeInTheDocument();
  });
});
