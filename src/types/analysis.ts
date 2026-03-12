export interface AnalysisResult {
  matchScore: number;
  matchLevel: "Excellent" | "Good" | "Fair" | "Poor";
  summary: string;
  keywords: {
    found: string[];
    missing: string[];
  };
  gapAnalysis: GapItem[];
  rewriteSuggestions: RewriteSuggestion[];
  strengths: string[];
}

export interface GapItem {
  category: string;
  description: string;
  severity: "High" | "Medium" | "Low";
}

export interface RewriteSuggestion {
  original: string;
  suggested: string;
  reason: string;
}

export interface AnalyzeRequest {
  cvText: string;
  jdText: string;
}
