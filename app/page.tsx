'use client'

import { useState } from 'react'
import ResearchForm from '@/components/ResearchForm'
import ResearchResults from '@/components/ResearchResults'
import ApiKeyConfig from '@/components/ApiKeyConfig'

export default function Home() {
  const [apiKeys, setApiKeys] = useState({
    openai: '',
    firecrawl: '',
  })
  const [researchResult, setResearchResult] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleResearch = async (topic: string) => {
    if (!apiKeys.openai || !apiKeys.firecrawl) {
      setError('Please configure both API keys')
      return
    }

    setIsLoading(true)
    setError(null)
    setResearchResult(null)

    try {
      const response = await fetch('/api/research', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          topic,
          openaiApiKey: apiKeys.openai,
          firecrawlApiKey: apiKeys.firecrawl,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Research failed')
      }

      const data = await response.json()
      setResearchResult(data.report)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            📘 AI Research Agent
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Deep research assistant powered by OpenAI Agents SDK and Firecrawl
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <ApiKeyConfig apiKeys={apiKeys} setApiKeys={setApiKeys} />
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6">
              <ResearchForm
                onResearch={handleResearch}
                isLoading={isLoading}
                disabled={!apiKeys.openai || !apiKeys.firecrawl}
              />

              {error && (
                <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                  <p className="text-red-800 dark:text-red-200">{error}</p>
                </div>
              )}

              {researchResult && (
                <div className="mt-6">
                  <ResearchResults report={researchResult} />
                </div>
              )}
            </div>
          </div>
        </div>

        <footer className="mt-12 text-center text-gray-600 dark:text-gray-400">
          <p>Powered by OpenAI Agents SDK and Firecrawl</p>
        </footer>
      </div>
    </main>
  )
}

