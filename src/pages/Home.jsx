import { useMemo, useState } from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import ChatArea from '../components/ChatArea'
import WelcomeScreen from '../components/WelcomeScreen'
import ChatInput from '../components/ChatInput'
import { sendMessage } from '../services/api'

const suggestions = [
  'How many casual leaves do employees get?',
  'Can interns work from home?',
  'Summarize the onboarding process.',
  'What is our refund policy?',
  'Who approves expenses above ₹50,000?'
]

const Home = () => {
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const hasConversation = messages.length > 0

  const handleSend = async (question = draft) => {
    const trimmed = question?.trim()
    if (!trimmed || isLoading) return

    const nextUserMessage = { role: 'user', content: trimmed }
    setMessages((prev) => [...prev, nextUserMessage])
    setDraft('')
    setIsLoading(true)

    try {
      const response = await sendMessage(trimmed)
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: response.answer,
          citations: response.citations
        }
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleClear = () => {
    setMessages([])
    setDraft('')
  }

  const handleSuggestionSelect = (question) => {
    handleSend(question)
  }

  const heroTitle = useMemo(
    () => (hasConversation ? 'Continue your knowledge search' : 'How can I help today?'),
    [hasConversation]
  )

  return (
    <div className="min-h-screen bg-slate-50 p-3 text-slate-800 md:p-4 lg:p-6">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-7xl flex-col gap-4 overflow-hidden rounded-[2rem] bg-slate-100/70 p-3 shadow-inner md:flex-row md:p-4 lg:p-5">
        <div className="w-full md:w-80">
          <Sidebar onNewChat={handleClear} />
        </div>

        <div className="flex flex-1 flex-col gap-4">
          <Header />
          <div className="flex-1 rounded-[2rem] border border-slate-200 bg-slate-50/70 p-4 shadow-sm md:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-brand-500">TechNova AI Knowledge</p>
                <h2 className="text-xl font-semibold text-slate-900">{heroTitle}</h2>
              </div>
            </div>

            {hasConversation ? (
              <ChatArea messages={messages} isLoading={isLoading} />
            ) : (
              <WelcomeScreen suggestions={suggestions} onSelect={handleSuggestionSelect} />
            )}
          </div>
          <ChatInput
            value={draft}
            onChange={setDraft}
            onSend={() => handleSend(draft)}
            onClear={handleClear}
            disabled={isLoading}
          />
        </div>
      </div>
    </div>
  )
}

export default Home
