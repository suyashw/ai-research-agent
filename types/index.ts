export interface ApiKeys {
  openai: string
  firecrawl: string
}

export interface ResearchRequest {
  topic: string
  openaiApiKey: string
  firecrawlApiKey: string
}

export interface ResearchResponse {
  report: string
}

export interface ResearchError {
  error: string
}

export interface DeepResearchResult {
  success: boolean
  final_analysis?: string
  sources_count?: number
  sources?: any[]
  error?: string
}

