import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { FiFileText } from 'react-icons/fi'

const ChatMessage = ({ message }) => {
  const isUser = message.role === 'user'

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm ${
          isUser
            ? 'bg-brand-500 text-white'
            : 'border border-slate-200 bg-white text-slate-700'
        }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap text-sm leading-7">{message.content}</p>
        ) : (
          <div className="space-y-3 text-sm leading-7">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
            {message.citations && message.citations.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Source
                </p>
                <div className="flex flex-wrap gap-2">
                  {message.citations.map((citation) => (
                    <div
                      key={citation.title}
                      className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-600"
                    >
                      <FiFileText className="text-brand-500" />
                      <span>{citation.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default ChatMessage
