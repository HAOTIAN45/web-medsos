export default function AuthLayout ({ children }) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-neutralLight">
            <div className="max-w-md w-full bg-white shadow-lg p-8 rounded-xl">
                {children}
            </div>
        </div>
    )
}