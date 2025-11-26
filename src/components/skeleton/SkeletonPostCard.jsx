export default function SkeletonPostCard() {
    return (
        <div className="w-full bg-white border border-gray-200 rounded-xl p-4 space-y-4">
            {/* Header */}
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse"></div>
                <div className="space-y-2">
                    <div className="w-32 h-4 bg-gray-200 animate-pulse rounded"></div>
                    <div className="w-20 h-3 bg-gray-200 animate-pulse rounded"></div>
                </div>
            </div>

            {/* Content image */}
            <div className="w-full h-64 bg-gray-200 animate-pulse rounded-lg"></div>

            {/* Caption */}
            <div className="space-y-2">
                <div className="w-3/4 h-4 bg-gray-200 animate-pulse rounded"></div>
                <div className="w-1/2 h-4 bg-gray-200 animate-pulse rounded"></div>
            </div>
        </div>
    );
}
