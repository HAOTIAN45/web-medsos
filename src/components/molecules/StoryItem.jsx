import Avatar from "../atoms/Avatar";

export default function StoryItem({ user }) {
    return (
        <div className="flex flex-col items-center gap-2">
            <div className="p-1 bg-linear-to-tr from-blue-500 to-green-400 rounded-full">
                <Avatar src={user.avatar} size="55px"/>
            </div>
            <p className="text-xs text-center">{user.username}</p>
        </div>
    )
}