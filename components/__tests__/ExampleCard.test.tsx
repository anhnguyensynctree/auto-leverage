// @vitest-environment jsdom
import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import ExampleCard from "@/components/ExampleCard";
import { EXAMPLES } from "@/lib/examples-data";
import type { ExampleData } from "@/lib/examples-data";

const RETAIL = EXAMPLES.find((e) => e.id === "retail") as ExampleData;
const FINANCE = EXAMPLES.find((e) => e.id === "finance") as ExampleData;
const SERVICE = EXAMPLES.find((e) => e.id === "service") as ExampleData;
const CONTENT = EXAMPLES.find((e) => e.id === "content") as ExampleData;

describe("ExampleCard — domain badge", () => {
  it("renders Retail domain badge", () => {
    render(<ExampleCard {...RETAIL} />);
    expect(screen.getByText("Retail")).toBeInTheDocument();
  });

  it("renders Finance domain badge", () => {
    render(<ExampleCard {...FINANCE} />);
    expect(screen.getByText("Finance")).toBeInTheDocument();
  });

  it("renders Service domain badge", () => {
    render(<ExampleCard {...SERVICE} />);
    expect(screen.getByText("Service")).toBeInTheDocument();
  });

  it("renders Content domain badge", () => {
    render(<ExampleCard {...CONTENT} />);
    expect(screen.getByText("Content")).toBeInTheDocument();
  });
});

describe("ExampleCard — useCase headline", () => {
  it("renders retail useCase headline", () => {
    render(<ExampleCard {...RETAIL} />);
    expect(screen.getByText(RETAIL.useCase)).toBeInTheDocument();
  });

  it("renders finance useCase headline", () => {
    render(<ExampleCard {...FINANCE} />);
    expect(screen.getByText(FINANCE.useCase)).toBeInTheDocument();
  });
});

describe("ExampleCard — drafted_input rendered as HTML table (no pre/code)", () => {
  it("renders drafted_input as a table, not a pre or code element", () => {
    render(<ExampleCard {...RETAIL} />);
    expect(document.querySelector("pre")).toBeNull();
    expect(document.querySelector("code")).toBeNull();
    const tables = document.querySelectorAll("table");
    expect(tables.length).toBeGreaterThan(0);
  });

  it("renders drafted_input table headers from markdown", () => {
    render(<ExampleCard {...RETAIL} />);
    expect(screen.getByText("Product")).toBeInTheDocument();
    expect(screen.getByText("Sessions")).toBeInTheDocument();
    expect(screen.getByText("Cart adds")).toBeInTheDocument();
    expect(screen.getByText("Completions")).toBeInTheDocument();
  });

  it("renders drafted_input table data rows", () => {
    render(<ExampleCard {...RETAIL} />);
    expect(screen.getByText("Sneakers")).toBeInTheDocument();
    expect(screen.getByText("Hoodies")).toBeInTheDocument();
  });
});

describe("ExampleCard — metric", () => {
  it("renders the metric sentence", () => {
    render(<ExampleCard {...RETAIL} />);
    expect(screen.getByText(RETAIL.metric)).toBeInTheDocument();
  });

  it("renders finance metric sentence", () => {
    render(<ExampleCard {...FINANCE} />);
    expect(screen.getByText(FINANCE.metric)).toBeInTheDocument();
  });
});

describe("ExampleCard — experiment rows", () => {
  it("renders all 4 experiment rows for retail", () => {
    render(<ExampleCard {...RETAIL} />);
    // Find the simulated run table (second table)
    const tables = document.querySelectorAll("table");
    const expTable = tables[tables.length - 1];
    // 1 header row + 4 data rows
    expect(expTable.querySelectorAll("tr")).toHaveLength(5);
  });

  it("renders experiment result values", () => {
    render(<ExampleCard {...RETAIL} />);
    expect(screen.getByText("18%")).toBeInTheDocument();
    expect(screen.getByText("23%")).toBeInTheDocument();
    expect(screen.getByText("28%")).toBeInTheDocument();
    expect(screen.getByText("26%")).toBeInTheDocument();
  });

  it("renders experiment status labels", () => {
    render(<ExampleCard {...RETAIL} />);
    expect(screen.getByText("No change")).toBeInTheDocument();
    expect(screen.getByText("Improved")).toBeInTheDocument();
    expect(screen.getByText("Best so far")).toBeInTheDocument();
    expect(screen.getByText("Slightly worse")).toBeInTheDocument();
  });
});

describe("ExampleCard — outcome", () => {
  it("renders retail outcome text", () => {
    render(<ExampleCard {...RETAIL} />);
    expect(screen.getByText(RETAIL.outcome)).toBeInTheDocument();
  });

  it("renders content outcome text", () => {
    render(<ExampleCard {...CONTENT} />);
    expect(screen.getByText(CONTENT.outcome)).toBeInTheDocument();
  });
});
