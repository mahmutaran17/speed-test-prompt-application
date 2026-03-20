'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'

interface Prompt {
  id: number
  prompt_text: string
  created_at: string
}

export default function Home() {
  const [promptText, setPromptText] = useState('')
  const [prompts, setPrompts] = useState<Prompt[]>([])
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)

  const fetchPrompts = async () => {
    setFetching(true)
    const { data, error } = await supabase
      .from('prompts')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error && data) {
      setPrompts(data)
    }
    setFetching(false)
  }

  useEffect(() => {
    fetchPrompts()
  }, [])

  const handleSave = async () => {
    if (!promptText.trim()) return

    setLoading(true)
    const { error } = await supabase
      .from('prompts')
      .insert([{ prompt_text: promptText.trim() }])

    if (!error) {
      setPromptText('')
      await fetchPrompts()
    }
    setLoading(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !loading) {
      handleSave()
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center py-16 px-4 sm:px-6">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs text-violet-400 mb-6 tracking-wide uppercase font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            AI Prompt Manager
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Prompt Registration
          </h1>
          <p className="mt-4 text-lg text-gray-400 max-w-xl mx-auto">
            Save and organize your AI prompts. Type below and hit save to store your prompt.
          </p>
        </div>

        {/* Input Form Area */}
        <div className="bg-white/5 backdrop-blur-md rounded-[2rem] p-6 sm:p-8 shadow-2xl border border-white/10">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              id="prompt-input"
              type="text"
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Enter your AI prompt here..."
              className="flex-1 bg-black/20 border border-white/10 rounded-2xl px-6 py-4 text-lg text-white placeholder-gray-500 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-500/20 transition-all duration-200 shadow-inner inset-y-0"
            />
            <button
              id="save-button"
              onClick={handleSave}
              disabled={loading || !promptText.trim()}
              className="px-8 py-4 bg-violet-600 hover:bg-violet-700 disabled:bg-white/5 disabled:text-gray-500 disabled:border-white/5 disabled:cursor-not-allowed text-lg font-semibold text-white rounded-2xl transition-all duration-200 hover:shadow-lg hover:shadow-violet-600/30 active:scale-[0.98] cursor-pointer whitespace-nowrap shadow-md border border-transparent"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-3">
                  <svg className="animate-spin h-5 w-5 text-white/70" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Saving
                </span>
              ) : (
                'Save Prompt'
              )}
            </button>
          </div>
        </div>

        {/* Prompt List */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-8 px-2">
            <h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest">
              Saved Prompts
            </h2>
            <span className="text-sm text-gray-300 font-medium px-4 py-1.5 rounded-full bg-white/5 border border-white/10">
              {prompts.length} {prompts.length === 1 ? 'prompt' : 'prompts'}
            </span>
          </div>

          {fetching ? (
            <div className="flex items-center justify-center py-20">
              <div className="flex flex-col items-center gap-4 text-gray-400">
                <svg className="animate-spin h-8 w-8 text-violet-500" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span className="text-base font-medium">Loading your prompts...</span>
              </div>
            </div>
          ) : prompts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center bg-white/5 rounded-3xl border-2 border-dashed border-white/10">
              <div className="w-16 h-16 rounded-2xl bg-black/20 border border-white/5 flex items-center justify-center mb-6 shadow-sm">
                <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m3.75 9v6m3-3H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
              </div>
              <p className="text-lg text-gray-200 font-medium">No prompts yet</p>
              <p className="text-base text-gray-500 mt-2">Start by saving your first prompt above.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {prompts.map((prompt, index) => (
                <div
                  key={prompt.id}
                  className="group bg-white/5 border border-white/10 rounded-xl p-5 shadow-sm hover:bg-white/10 hover:border-white/20 transition-all duration-200"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
                    <p className="text-base sm:text-lg text-gray-200 leading-relaxed flex-1 font-medium">
                      {prompt.prompt_text}
                    </p>
                    <span className="text-xs text-gray-400 whitespace-nowrap mt-1 sm:mt-0 font-mono bg-black/30 px-3 py-1.5 rounded-lg border border-white/5 shadow-inner">
                      {new Date(prompt.created_at).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}