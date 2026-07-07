import ChatMessage from './ChatMessage'
import TypingIndicator from './TypingIndicator'

const ChatArea = ({ messages, isLoading }) => (
  <div className="flex h-[calc(100vh-24rem)] flex-col gap-4 overflow-y-auto rounded-[1.5rem] border border-slate-200 bg-white/80 p-4 shadow-inner md:h-[calc(100vh-22rem)]">
    {messages.map((message, index) => (
      <ChatMessage key={`${message.role}-${index}`} message={message} />
    ))}
    {isLoading && (
      <div className="flex justify-start">
        <TypingIndicator />
      </div>
    )}
  </div>
)

export default ChatArea
