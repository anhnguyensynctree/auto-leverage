export type ExampleData = {
  id: string;
  domain: string;
  useCase: string;
  drafted_input: string;
  metric: string;
  experiment_rows: { experiment: string; result: string; status: string }[];
  outcome: string;
};

export const EXAMPLES: ExampleData[] = [
  {
    id: "retail",
    domain: "Retail",
    useCase:
      "I run a small online shop and want to reduce cart abandonment",
    drafted_input: `| Product | Sessions | Cart adds | Completions |
|---------|----------|-----------|-------------|
| Sneakers | 420 | 180 | 32 |
| Hoodies | 310 | 140 | 21 |
| Caps | 190 | 80 | 14 |`,
    metric:
      "We'd watch cart completion rate improve over each experiment",
    experiment_rows: [
      { experiment: "1", result: "18%", status: "No change" },
      { experiment: "2", result: "23%", status: "Improved" },
      { experiment: "3", result: "28%", status: "Best so far" },
      { experiment: "4", result: "26%", status: "Slightly worse" },
    ],
    outcome:
      "By experiment 3, cart completion reached 28% — up from 18% baseline",
  },
  {
    id: "finance",
    domain: "Finance",
    useCase:
      "I trade independently and want to improve my strategy win rate",
    drafted_input: `| Setup | Trades taken | Wins | Losses |
|-------|-------------|------|--------|
| Trend follow | 48 | 22 | 26 |
| Mean revert | 31 | 13 | 18 |
| Breakout | 27 | 11 | 16 |`,
    metric: "We'd watch win rate improve over each experiment",
    experiment_rows: [
      { experiment: "1", result: "41%", status: "No change" },
      { experiment: "2", result: "46%", status: "Improved" },
      { experiment: "3", result: "52%", status: "Best so far" },
      { experiment: "4", result: "50%", status: "Slightly worse" },
    ],
    outcome:
      "By experiment 3, win rate reached 52% — the clearest edge found",
  },
  {
    id: "service",
    domain: "Service",
    useCase:
      "I run a yoga studio and want more students to rebook after their first session",
    drafted_input: `| Class type | First-timers | Rebooked | Drop-off |
|------------|-------------|----------|----------|
| Hatha | 54 | 17 | 37 |
| Vinyasa | 41 | 11 | 30 |
| Yin | 29 | 7 | 22 |`,
    metric: "We'd watch rebooking rate improve over each experiment",
    experiment_rows: [
      { experiment: "1", result: "28%", status: "No change" },
      { experiment: "2", result: "33%", status: "Improved" },
      { experiment: "3", result: "41%", status: "Best so far" },
      { experiment: "4", result: "39%", status: "Slightly worse" },
    ],
    outcome:
      "By experiment 3, rebooking reached 41% — nearly 1 in 2 students",
  },
  {
    id: "content",
    domain: "Content",
    useCase:
      "I write a weekly newsletter and want to reduce unsubscribes after the first email",
    drafted_input: `| Subject style | Sends | Opens | Unsubscribes |
|---------------|-------|-------|--------------|
| Question hook | 620 | 291 | 51 |
| Story lead | 580 | 252 | 48 |
| List format | 540 | 210 | 44 |`,
    metric:
      "We'd watch first-email unsubscribe rate fall over each experiment",
    experiment_rows: [
      { experiment: "1", result: "8.2%", status: "No change" },
      { experiment: "2", result: "6.1%", status: "Improved" },
      { experiment: "3", result: "4.3%", status: "Best so far" },
      { experiment: "4", result: "4.9%", status: "Slightly worse" },
    ],
    outcome:
      "By experiment 3, unsubscribes fell to 4.3% — less than half the start",
  },
];
