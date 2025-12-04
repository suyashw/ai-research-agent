'use client'

import { useState } from 'react'

interface ResearchResultsProps {
  report: string
}

export default function ResearchResults({ report }: ResearchResultsProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const downloadReport = () => {
    const blob = new Blob([report], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `research_report_${new Date().getTime()}.md`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Enhanced Research Report
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
          >
            {isExpanded ? 'Collapse' : 'Expand'}
          </button>
          <button
            onClick={downloadReport}
            className="px-4 py-2 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
          >
            Download Report
          </button>
        </div>
      </div>

      <div
        className={`prose prose-lg dark:prose-invert max-w-none ${
          isExpanded ? '' : 'max-h-96 overflow-y-auto'
        }`}
      >
        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="whitespace-pre-wrap text-gray-800 dark:text-gray-200">
            {report}
          </div>
        </div>
      </div>
    </div>
  )
}

