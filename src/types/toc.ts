export interface TableOfContentsItem {
  uuid: string;
  topicName: string;
  pattern: string;
  difficulty: string;
  canonicalLink: string;
}

export interface TableOfContents {
  topics: TableOfContentsItem[];
}
