import { NavLink } from "react-router";
import { FaHome, FaCompass, FaBookmark, FaUser, FaBell, FaEnvelope, FaListUl, FaEllipsisH, FaSave } from "react-icons/fa";

const menu = [
  { icon: <FaHome />, label: "Home", route: "/dashboard2" },
  { icon: <FaCompass />, label: "Explore", route: "/dashboard2/explore" },
  { icon: <FaBookmark />, label: "Saved", route: "/dashboard2/save" },
  { icon: <FaBell />, label: "Notifications", route: "/dashboard2/notification" },
  { icon: <FaEnvelope />, label: "Messages", route: "/dashboard2/message" },
  { icon: <FaSave />, label: "Bookmark", route: "/dashboard2/bookmark" },
  { icon: <FaListUl />, label: "Lists", route: "/lists" },
  { icon: <FaUser />, label: "Profile", route: "/profile" },
  { icon: <FaEllipsisH />, label: "More", route: "/more " },
];

export default function Sidebar() {
  return (
    <aside className="hidden lg:block w-64 bg-white border-r p-6 h-screen sticky top-0">
      <div className="flex flex-col gap-4">
        {menu.map((item, i) => (
          <NavLink
            key={i}
            to={item.route}
            className="flex items-center gap-3 mb-2 text-gray-700 font-medium hover:text-blue-500 cursor-pointer"
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </div>
      <button className="w-full py-2 mt-4 bg-blue-500 text-white font-semibold rounded-full">
        Tweet
      </button>
    </aside>
  );
}
