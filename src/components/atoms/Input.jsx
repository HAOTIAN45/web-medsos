export default function Input({ label, id, error, ...props }) {
    return (
        <div className="flex flex-col gap-1">
            {label && (
                <label htmlFor={id} className="text-sm font-medium text-neutralDark">
                    {label}
                </label>
            )}
            <input
                id={id}
                {...props}
                aria-invalid={!!error}
                aria-describedby={error? `${id}-error` : undefined}
                className={`border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${error ? "border-red-400" : "border-neutralLight"} bg-white`}
            />
            {error && (
                <p id={`${id}-error`} role="alert" className="text-sm text-red-600 mt-1">
                    {error}
                </p>
            )} 
        </div>
    )
}