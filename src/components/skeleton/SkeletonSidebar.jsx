export default function SkeletonSidebar() {
    return (
        <aside className="w-56 h-screen border-r border-gray-200 p-4 hidden md:block">
            <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gray-200 animate-pulse rounded-full"></div>
                        <div className="w-24 h-4 bg-gray-200 animate-pulse rounded"></div>
                    </div>
                ))}
            </div>
        </aside>
    );
}
