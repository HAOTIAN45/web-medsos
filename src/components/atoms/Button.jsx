export default function Button({ children, className = "", loading = false, ...props }) {
  return (
    <button
      type={props.type || "button"}
      disabled={loading || props.disabled}
      {...props}
      className={`w-full py-3 rounded-lg text-white transition disabled:opacity-60 disabled:cursor-not-allowed 
        ${loading ? "bg-primary/90" : "bg-primary hover:bg-blue-700"} ${className}`}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2">
          <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" opacity="0.25" />
            <path d="M22 12a10 10 0 00-10-10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          </svg>
          <span>Loading...</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
}
