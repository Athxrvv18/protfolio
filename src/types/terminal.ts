export interface TerminalHistory {
  id: number;
  type: "input" | "output";
  text: string;
}