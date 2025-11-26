export default function IconButton({ icon, onClick }) {
    return (
        <button
            onClick={onClick}
            className="p-2 rounded-full hover:bg-gray-100 transition"
        >
            {icon}
        </button>
    )
}