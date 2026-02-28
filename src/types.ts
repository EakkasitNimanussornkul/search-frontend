// src/types.ts
export interface SearchResultItem {
  score: number;
  text: string;
  title: string;
  url: string;
}

export interface SearchResponse {
  elapse: number;
  results: SearchResultItem[];
  status: string;
  total_hit: number;
}