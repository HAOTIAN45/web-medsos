export default function SkeletonNavbar() {
    return (
        <div className="w-full h-16 bg-white border-b border-gray-200 flex items-center px-4">
            <div className="w-32 h-6 bg-gray-200 animate-pulse rounded"></div>
            <div className="flex ml-auto gap-4">
                <div className="w-6 h-6 bg-gray-200 animate-pulse rounded-full"></div>
                <div className="w-6 h-6 bg-gray-200 animate-pulse rounded-full"></div>
                <div className="w-6 h-6 bg-gray-200 animate-pulse rounded-full"></div>
            </div>
        </div>
    );
}
