import PageTransition from "../atoms/PageTransition"

const convos = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    avatar: `/assets/explore/image-${(i) + 1}.jpg`,
    name: [
        "Alya", "Bima", "Cinta", "Dedi", "Eka", "Fajar", "Gita", "Hendro", "Ika", "Jaya", "Kiki", "Lina"
    ][i % 12],
    preview: "This is a sample preview message to create a lively messages screen. Click to open chat.",
    unread: i % 3 === 0,
}));

export default function MessagePage() {
    return (
        <PageTransition>
            <div className="space-y-4 mt-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold">Messages</h2>
                    <div className="text-sm text-gray-600">Chats</div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {convos.map((c) => (
                        <div key={c.id} className="flex items-center gap-3 bg-white rounded-lg p-3 shadow-sm">
                            <img src={c.avatar} alt={c.name} className="w-12 h-12 rounded-full object-cover" />
                            <div className="flex-1">
                                <div className="flex items-center justify-between">
                                    <div className="font-medium">{c.name}</div>
                                    <div className="text-xs text-gray-500">{c.unread ? "New" : "1d"}</div>
                                </div>
                                <div className="text-sm text-gray-600 mt-1">{c.preview}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </PageTransition>
    )
}