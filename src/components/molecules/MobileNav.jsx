import { NavLink } from "react-router";
import { FaHome, FaCompass, FaBell, FaEnvelope, FaBookmark } from "react-icons/fa";

const nav = [
  { icon: <FaHome />, route: "/dashboard2" },
  { icon: <FaCompass />, route: "/dashboard2/explore" },
  { icon: <FaBell />, route: "/dashboard2/notification" },
  { icon: <FaEnvelope />, route: "/dashboard2/message" },
  { icon: <FaBookmark />, route: "/dashboard2/save" },
];

export default function MobileNav() {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow-md z-50 flex justify-between px-6 py-3">
      {nav.map((item, i) => (
        <NavLink
          key={i}
          to={item.route}
          className="text-xl text-gray-700 hover:text-blue-600 transition duration-200"
        >
          {item.icon}
        </NavLink>
      ))}
    </div>
  );
}
