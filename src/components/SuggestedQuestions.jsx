const SuggestedQuestions = ({ suggestions, onSelect }) => (
  <div className="grid gap-3 md:grid-cols-2">
    {suggestions.map((item) => (
      <button
        key={item}
        type="button"
        onClick={() => onSelect(item)}
        className="rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-soft"
      >
        <p className="text-sm font-semibold text-slate-800">{item}</p>
      </button>
    ))}
  </div>
)

export default SuggestedQuestions
