'use client'

import { useState, useEffect } from 'react'

interface ApiKeyConfigProps {
  apiKeys: {
    openai: string
    firecrawl: string
  }
  setApiKeys: (keys: { openai: string; firecrawl: string }) => void
}

export default function ApiKeyConfig({ apiKeys, setApiKeys }: ApiKeyConfigProps) {
  const [openaiKey, setOpenaiKey] = useState(apiKeys.openai)
  const [firecrawlKey, setFirecrawlKey] = useState(apiKeys.firecrawl)
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    // Load from localStorage
    const savedOpenai = localStorage.getItem('openai_api_key')
    const savedFirecrawl = localStorage.getItem('firecrawl_api_key')
    
    if (savedOpenai) {
      setOpenaiKey(savedOpenai)
      setApiKeys({ ...apiKeys, openai: savedOpenai })
    }
    if (savedFirecrawl) {
      setFirecrawlKey(savedFirecrawl)
      setApiKeys({ ...apiKeys, firecrawl: savedFirecrawl })
    }
  }, [])

  const handleOpenaiChange = (value: string) => {
    setOpenaiKey(value)
    setApiKeys({ ...apiKeys, openai: value })
    localStorage.setItem('openai_api_key', value)
  }

  const handleFirecrawlChange = (value: string) => {
    setFirecrawlKey(value)
    setApiKeys({ ...apiKeys, firecrawl: value })
    localStorage.setItem('firecrawl_api_key', value)
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          API Configuration
        </h2>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        >
          {isExpanded ? '▼' : '▶'}
        </button>
      </div>

      {isExpanded && (
        <div className="space-y-4">
          <div>
            <label htmlFor="openai-key" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              OpenAI API Key
            </label>
            <input
              id="openai-key"
              type="password"
              value={openaiKey}
              onChange={(e) => handleOpenaiChange(e.target.value)}
              placeholder="sk-..."
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white text-sm"
            />
          </div>

          <div>
            <label htmlFor="firecrawl-key" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Firecrawl API Key
            </label>
            <input
              id="firecrawl-key"
              type="password"
              value={firecrawlKey}
              onChange={(e) => handleFirecrawlChange(e.target.value)}
              placeholder="fc-..."
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white text-sm"
            />
          </div>

          <div className="text-xs text-gray-500 dark:text-gray-400">
            <p>Keys are stored locally in your browser</p>
          </div>
        </div>
      )}

      <div className="mt-4 flex items-center gap-2">
        <div className={`h-2 w-2 rounded-full ${apiKeys.openai && apiKeys.firecrawl ? 'bg-green-500' : 'bg-red-500'}`}></div>
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {apiKeys.openai && apiKeys.firecrawl ? 'Configured' : 'Not Configured'}
        </span>
      </div>
    </div>
  )
}

