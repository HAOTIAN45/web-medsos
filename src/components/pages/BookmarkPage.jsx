import PageTransition from "../atoms/PageTransition"

export default function BookmarkPage() {
    return (
        <PageTransition>
            <div className="space-y-4 mt-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold">Bookmark</h2>
                    <div className="text-sm text-gray-600">Your bookmarkes posts</div>
                </div>
            </div>
        </PageTransition>
    )
}