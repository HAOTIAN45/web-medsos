export default function TextButton({ children, onClick }) {
    return (
        <button
            onClick={onClick}
            className="hidden xl:block text-blue-600 font-semibold hover:underline text-sm"
        >
            {children}
        </button>
    )
}