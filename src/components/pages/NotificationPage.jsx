import PageTransition from "../atoms/PageTransition"

const notifications = Array.from({ length: 16 }).map((_, i) => ({
    id: i,
    avatar: `/assets/explore/image-${(i) + 1}.jpg`,
    person: [
        "Alex",
        "Michael",
        "Laura",
        "Johan",
        "Grace",
        "Rey",
        "Albert",
        "Megan",
        "Chelsea",
        "Angela",
        "Neysa",
        "Paul",
        "Robert",
        "Jejouw",
        "Mohan",
        "Santo"
    ][i % 16],
    text: [
        "liked your post",
        "commented: Amazing work!",
        "started following you",
        "mentioned you in a comment",
        "shared your post",
    ][i % 5],
    time: [`2m`, `10m`, `1h`, `yesterday`, `2d`][i % 5],
}))

export default function NotificationPage() {
    return (
        <PageTransition>
            <div className="space-y-4 mt-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold">Notifications</h2>
                    <div className="text-sm text-gray-600">Recent activity</div>
                </div>

                <div className="bg-white rounded-2xl p-3 shadow-sm mb-7">
                    {notifications.map((n) => (
                        <div key={n.id} className="flex items-start gap-3 p-3 hover:bg-zinc-50 rounded-md">
                            <img src={n.avatar} alt="Notifications" className="w-12 h-12 rounded-full object-cover" />
                            <div className="flex-1">
                                <div className="text-sm">
                                    <span className="font-semibold">{n.person} <span className="text-gray-600">{n.text}</span></span>
                                </div>
                                <div className="text-xs mt-1 text-gray-500">{n.time} ago</div>
                            </div>
                            <div className="text-xs text-blue-600">View</div>
                        </div>
                    ))}
                </div>
            </div>
        </PageTransition>
    )
}