import SuggestedUser from "../molecules/SuggestedUser";

export default function Suggestions({ users }) {
  return (
    // <div className="hidden xl:block w-72 px-4">
    <div className="hidden lg:block w-72 px-4 py-6 border-l">
      <h3 className="font-semibold text-gray-700 mb-4">Suggested for you</h3>

      {users.map((u, i) => (
        <SuggestedUser user={u} key={i} />
      ))}
    </div>
  );
}
