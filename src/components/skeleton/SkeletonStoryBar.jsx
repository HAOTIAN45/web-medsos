export default function SkeletonStoryBar() {
    return (
        <div className="flex gap-4 p-4 overflow-x-auto">
            {[...Array(8)].map((_, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                    <div className="w-14 h-14 rounded-full bg-gray-200 animate-pulse"></div>
                    <div className="w-12 h-3 bg-gray-200 animate-pulse rounded"></div>
                </div>
            ))}
        </div>
    );
}
