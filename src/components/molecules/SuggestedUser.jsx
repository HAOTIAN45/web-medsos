import Avatar from "../atoms/Avatar";
import TextButton from "../atoms/TextButton";

export default function SuggestedUser({ user }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-2">
        <Avatar src={user.avatar} size="40px" />
        <div>
          <p className="font-medium text-sm">{user.username}</p>
          <p className="text-xs text-gray-500">Recommended</p>
        </div>
      </div>

      <TextButton>Follow</TextButton>
    </div>
  );
}
