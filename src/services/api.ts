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

const BASE_URL = 'http://127.0.0.1:5000'; // Update if your Flask app runs on a different port

export const fetchBM25 = async (query: string): Promise<SearchResponse> => {
  const response = await fetch(`${BASE_URL}/search_bm25?query=${encodeURIComponent(query)}`);
  return response.json();
};

export const fetchTFIDF = async (query: string): Promise<SearchResponse> => {
  const response = await fetch(`${BASE_URL}/search_tf-idf?query=${encodeURIComponent(query)}`);
  return response.json();
};