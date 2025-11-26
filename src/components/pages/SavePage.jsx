import PageTransition from "../atoms/PageTransition"

const saved = Array.from({ length: 8 }).map((_, i) => ({
    id: i,
    title: `Saved Post #${i+1}`,
    snippet: "This is a saved post - long description to make the page lively and rich with content.",
    img: `/assets/explore/image-${(i) + 1}.jpg`,
}));

export default function SavePage() {
    return (
        <PageTransition>
            <div className="space-y-4 mt-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold">Saved</h2>
                    <div className="text-sm text-gray-600">Your saved posts</div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {saved.map((s) => (
                        <article key={s.id} className="bg-white rounded-xl p-4 shadow-sm">
                            <div className="md:flex gap-4">
                                <img src={s.img} alt={s.title} className="w-full h-32 md:w-44 md:h-28 object-cover rounded-lg"/>
                                <div className="flex-1">
                                    <div className="font-semibold text-lg">{s.title}</div>
                                    <p className="text-sm text-gray-600 mt-2">{s.snippet.repeat(3)}</p>
                                    <div className="mt-3 flex gap-2">
                                        <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm">Open</button>
                                        <button className="px-3 py-1 rounded border text-sm">Remove</button>
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </PageTransition>
    )
}