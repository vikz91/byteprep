export interface Example {
  input: string;
  output: string | number;
  explanation: string;
}

export interface JavaScriptVariant {
  code: string;
  time: string;
  space: string;
}

export interface JavaScriptTab {
  variants: JavaScriptVariant[];
}

export interface TopicTabs {
  concept: string;
  pseudocode: string;
  examples: Example[];
  javascript: JavaScriptTab;
  faang: string[];
  tips: string[];
}

export interface Topic {
  id: string;
  title: string;
  tabs: TopicTabs;
}

export interface PatternData {
  pattern: string;
  difficulty: string;
  topics: Topic[];
}

