export interface Command {
  title: string;
  command: string;
  description: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  syntax?: string;
  examples: string[];
  warning?: string;
  related?: string;
}

export interface Category {
  title: string;
  icon: string;
  commands: Command[];
}

export interface CommandsData {
  [key: string]: Category;
}
