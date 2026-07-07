import { FiSend, FiTrash2 } from 'react-icons/fi'

const ChatInput = ({ value, onChange, onSend, onClear, disabled }) => {
  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      onSend()
    }
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-3 shadow-soft">
      <div className="flex flex-col gap-3 md:flex-row md:items-end">
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          rows={3}
          placeholder="Ask anything about your company..."
          className="min-h-[96px] w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-brand-500 focus:bg-white"
        />
        <div className="flex gap-2 md:flex-col">
          <button
            type="button"
            onClick={onSend}
            disabled={disabled || !value.trim()}
            className="inline-flex items-center justify-center rounded-2xl bg-brand-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <FiSend className="mr-2" />
            Send
          </button>
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center justify-center rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
          >
            <FiTrash2 className="mr-2" />
            Clear Chat
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChatInput
