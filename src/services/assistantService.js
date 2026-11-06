import { assistantKnowledgeBase } from '../data/assistantKnowledge.js'

/**
 * Local Grounded Assistant Service
 * Answers questions strictly using verified portfolio knowledge.
 * Zero external LLM keys or cloud API leaks.
 */

export function queryLocalAssistant(query) {
  if (!query || typeof query !== 'string') {
    return {
      success: false,
      answer: 'Please enter a question about Devesh’s projects, architecture, skills, or experience.',
      qualifications: null,
      action: null
    }
  }

  const cleanQuery = query.toLowerCase().trim()
  const queryTokens = cleanQuery.split(/[\s,?.!]+/).filter(Boolean)

  let bestMatch = null
  let highestScore = 0

  for (const entry of assistantKnowledgeBase) {
    let score = 0

    // Exact question match bonus
    if (cleanQuery.includes(entry.question.toLowerCase())) {
      score += 15
    }

    // Keyword matching
    for (const kw of entry.keywords) {
      if (cleanQuery.includes(kw)) {
        score += 5
      }
      for (const token of queryTokens) {
        if (token.length > 2 && kw.includes(token)) {
          score += 2
        }
      }
    }

    // Direct question tokens matching
    const qTokens = entry.question.toLowerCase().split(/\s+/)
    for (const token of queryTokens) {
      if (token.length > 3 && qTokens.includes(token)) {
        score += 3
      }
    }

    if (score > highestScore) {
      highestScore = score
      bestMatch = entry
    }
  }

  if (bestMatch && highestScore >= 4) {
    return {
      success: true,
      query,
      answer: bestMatch.answer,
      qualifications: bestMatch.qualifications,
      action: bestMatch.action,
      matchedQuestion: bestMatch.question,
      mode: 'grounded-local'
    }
  }

  // Fallback for ungrounded or unknown queries
  return {
    success: false,
    query,
    answer:
      'I only answer questions grounded in Devesh’s verified portfolio, repositories, and engineering documentation. I do not have verified records on that topic or speculation is required.',
    qualifications:
      'Information on unverified performance metrics, non-public credentials, or outside topics is deliberately omitted.',
    action: { label: 'Contact Devesh Directly', targetId: 'contact' },
    mode: 'grounded-fallback'
  }
}

/**
 * Optional Server-Side Backend Adapter
 * If a secure proxy server is configured in future, it can be passed here.
 * Defaults to graceful local fallback without exposing credentials.
 */
export async function queryAssistant(query, serverEndpoint = null) {
  if (serverEndpoint) {
    try {
      const response = await fetch(serverEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      })
      if (response.ok) {
        const data = await response.json()
        return {
          ...data,
          mode: 'server-verified'
        }
      }
    } catch (e) {
      console.warn('Optional backend endpoint unavailable; falling back to local grounded knowledge.', e)
    }
  }

  // Standard safe local response
  return queryLocalAssistant(query)
}
