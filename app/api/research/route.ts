import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

interface ResearchRequest {
  topic: string
  openaiApiKey: string
  firecrawlApiKey: string
}

interface DeepResearchResult {
  success: boolean
  final_analysis?: string
  sources_count?: number
  sources?: any[]
  error?: string
}

async function deepResearch(
  query: string,
  firecrawlApiKey: string,
  maxDepth: number = 3,
  timeLimit: number = 180,
  maxUrls: number = 10
): Promise<DeepResearchResult> {
  try {
    // Use Firecrawl API directly via fetch
    const response = await fetch('https://api.firecrawl.dev/v1/deep-research', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${firecrawlApiKey}`,
      },
      body: JSON.stringify({
        query,
        maxDepth,
        timeLimit,
        maxUrls,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'Unknown error' }))
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`)
    }

    const results = await response.json()

    return {
      success: true,
      final_analysis: results.data?.finalAnalysis || results.finalAnalysis || '',
      sources_count: results.data?.sources?.length || results.sources?.length || 0,
      sources: results.data?.sources || results.sources || [],
    }
  } catch (error: any) {
    console.error('Deep research error:', error)
    return {
      success: false,
      error: error.message || 'Deep research failed',
    }
  }
}

async function runResearchAgent(
  topic: string,
  openaiApiKey: string,
  firecrawlApiKey: string
): Promise<string> {
  const openai = new OpenAI({ apiKey: openaiApiKey })

  // Step 1: Initial Research
  const researchResult = await deepResearch(topic, firecrawlApiKey)

  if (!researchResult.success || !researchResult.final_analysis) {
    throw new Error(researchResult.error || 'Research failed')
  }

  const initialReport = researchResult.final_analysis

  // Step 2: Enhance the report using OpenAI
  const elaborationPrompt = `You are an expert content enhancer specializing in research elaboration.

RESEARCH TOPIC: ${topic}

INITIAL RESEARCH REPORT:
${initialReport}

Please enhance this research report with additional information, examples, case studies, and deeper insights while maintaining its academic rigor and factual accuracy. Add:
- More detailed explanations of complex concepts
- Relevant examples, case studies, and real-world applications
- Expanded key points with additional context and nuance
- Visual elements descriptions (charts, diagrams, infographics)
- Latest trends and future predictions
- Practical implications for different stakeholders

Maintain the original structure while making it more comprehensive. Ensure all additions are relevant and valuable to the topic.`

  const completion = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content:
          'You are an expert research assistant that enhances research reports with detailed explanations, examples, and insights.',
      },
      {
        role: 'user',
        content: elaborationPrompt,
      },
    ],
    temperature: 0.7,
    max_tokens: 4000,
  })

  const enhancedReport = completion.choices[0]?.message?.content || initialReport

  return enhancedReport
}

export async function POST(request: NextRequest) {
  try {
    const body: ResearchRequest = await request.json()

    if (!body.topic || !body.openaiApiKey || !body.firecrawlApiKey) {
      return NextResponse.json(
        { error: 'Missing required fields: topic, openaiApiKey, or firecrawlApiKey' },
        { status: 400 }
      )
    }

    const report = await runResearchAgent(
      body.topic,
      body.openaiApiKey,
      body.firecrawlApiKey
    )

    return NextResponse.json({ report })
  } catch (error: any) {
    console.error('Research API error:', error)
    return NextResponse.json(
      { error: error.message || 'An error occurred during research' },
      { status: 500 }
    )
  }
}

