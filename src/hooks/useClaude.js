'use client'
import { useState } from 'react'

export function useClaude() {
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  const generate = async (userPrompt, systemPrompt, maxTokens = 1200) => {
    setLoading(true)
    setError(null)
    try {
      const apiKey = process.env.NEXT_PUBLIC_ANTHROPIC_API_KEY
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(apiKey ? { 'x-api-key': apiKey } : {}),
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: maxTokens,
          system: systemPrompt,
          messages: [{ role: 'user', content: userPrompt }],
        }),
      })
      const data = await res.json()
      return data.content?.map(b => b.text || '').join('') || ''
    } catch (e) {
      setError('Claude API error — check your API key in .env.local')
      return null
    } finally {
      setLoading(false)
    }
  }

  return { generate, loading, error }
}
