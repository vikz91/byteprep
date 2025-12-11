export interface ConceptTab {
  summary: string;
  intuition: string;
  example: {
    input: string;
    output: string;
    explanation: string;
  };
  coreConcepts: string[];
}

export interface PatternVariant {
  title: string;
  description: string;
}

export interface PatternTab {
  patternSteps: string[];
  pseudocode: string;
  variants: PatternVariant[];
  complexityAnalysis: {
    time: string;
    space: string;
  };
}

export interface CodeTab {
  javascript: string;
  typescript: string;
  codeExplanation: string;
  trickyParts: string[];
  complexity: {
    time: string;
    space: string;
  };
}

export interface FAANGAskedAt {
  company: string;
  year: number;
  notes: string;
}

export interface LeetCodeLink {
  title: string;
  url: string;
}

export interface OtherRead {
  title: string;
  url: string;
}

export interface FAANGTab {
  askedAt: FAANGAskedAt[];
  leetcodeLinks: LeetCodeLink[];
  otherReads: OtherRead[];
}

export interface TipsTab {
  edgeCases: string[];
  quickSolve: string[];
}

export interface ContentTabs {
  concept: ConceptTab;
  pattern: PatternTab;
  code: CodeTab;
  faang: FAANGTab;
  tips: TipsTab;
}

export interface ContentItem {
  id: string;
  pattern: string;
  difficulty: string;
  topicName: string;
  canonicalLink: string;
  sectionName: string;
  level: string;
  tags: string[];
  tabs: ContentTabs;
}

