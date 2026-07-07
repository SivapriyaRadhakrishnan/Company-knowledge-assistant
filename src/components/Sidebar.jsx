import { FiHelpCircle, FiMessageSquare, FiPlus, FiSettings } from 'react-icons/fi'

const recentChats = ['Leave policy overview', 'WFH exemptions', 'Expense approval']

const Sidebar = ({ onNewChat }) => (
  <aside className="flex h-full w-full flex-col justify-between rounded-[2rem] border border-slate-200 bg-slate-950 p-5 text-slate-200 shadow-soft">
    <div>
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-500/20 text-lg font-semibold text-brand-200">
          T
        </div>
        <div>
          <p className="text-sm font-semibold text-white">TechNova</p>
          <p className="text-xs text-slate-400">AI Assistant</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onNewChat}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:border-brand-500 hover:bg-slate-800"
      >
        <FiPlus />
        New Chat
      </button>

    </div>

    <button
      type="button"
      className="flex items-center gap-2 rounded-2xl border border-slate-800 px-3 py-2 text-sm text-slate-300 transition hover:bg-slate-900"
    >
      <FiSettings />
      Settings
    </button>
  </aside>
)

export default Sidebar
