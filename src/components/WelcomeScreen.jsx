import { FiZap } from 'react-icons/fi'
import SuggestedQuestions from './SuggestedQuestions'

const WelcomeScreen = ({ suggestions, onSelect }) => (
  <div className="flex flex-col items-center justify-center rounded-[2rem] border border-slate-200 bg-white/80 px-6 py-12 text-center shadow-sm backdrop-blur md:px-10">
    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
      <FiZap className="text-2xl" />
    </div>
    <h2 className="text-2xl font-semibold text-slate-900">Welcome to TechNova AI Assistant</h2>
    <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
      Ask questions about company policies and internal documents in a secure, modern knowledge workspace.
    </p>
    <div className="mt-8 w-full max-w-3xl">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
        Suggested Questions
      </p>
      <SuggestedQuestions suggestions={suggestions} onSelect={onSelect} />
    </div>
  </div>
)

export default WelcomeScreen
