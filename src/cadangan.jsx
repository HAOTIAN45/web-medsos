// import { useContext } from "react";
// import { AuthContext } from "../../context/AuthContext";
// import { FaSearch, FaUserCircle } from "react-icons/fa";

// export default function Navbar() {
//     const { user, logout } = useContext(AuthContext);

//     return (
//         <nav className="w-full bg-white border-b-2 shadow-sm px-6 py-4 flex items-center justify-between">
//             <h1 className="text-xl font-bold text-zinc-900">SosialMediaX</h1>

//             {/* <div className="flex items-center gap-4">
//                 <p className="font-medium">{user?.fullname}</p>
//                 <button
//                 onClick={logout}
//                 className="text-sm bg-red-500 text-white px-4 py-2 rounded-lg"
//                 >
//                     Logout
//                 </button>
//             </div> */}

//             <div className="hidden md:flex items-center justify-center bg-gray-100 rounded-full border px-3 py-1 w-64">
//                 <FaSearch className="text-gray-600" />
//                 <input
//                     type="text"
//                     placeholder="Search"
//                     className="bg-transparent px-3 w-full text-sm focus:outline-none"
//                 />
//             </div>

//             <FaUserCircle size={28} className="text-gray-800"/>

//         </nav>
//     )
// }

// import { FaSearch, FaUserCircle } from "react-icons/fa";

// export default function Navbar() {
//   return (
//     <nav className="w-full bg-white border-b shadow-sm py-3 px-6 flex justify-between items-center">
//       <h1 className="text-2xl font-bold text-blue-600">SocialApp</h1>

//       <div className="hidden md:flex items-center bg-gray-100 rounded-full px-3 py-1 w-64">
//         <FaSearch className="text-gray-500" />
//         <input
//           type="text"
//           placeholder="Search"
//           className="bg-transparent px-3 w-full text-sm focus:outline-none"
//         />
//       </div>

//       <FaUserCircle size={28} className="text-gray-600" />
//     </nav>
//   );
// }




// import { useEffect, useState } from "react";
// import SkeletonNavbar from "../components/skeleton/SkeletonNavbar";
// import SkeletonSidebar from "../components/skeleton/SkeletonSidebar";
// import SkeletonPostCard from "../components/skeleton/SkeletonPostCard";
// import SkeletonStoryBar from "../components/skeleton/SkeletonStoryBar";

// export default function Dashboard() {
//     const [loading, setLoading] = useState(true);
//     const [posts, setPosts] = useState([]);

//     useEffect(() => {
//         // simulasi fetching data API
//         setTimeout(() => {
//             setPosts([
//                 { id: 1, content: "Post 1" },
//                 { id: 2, content: "Post 2" },
//             ]);
//             setLoading(false);
//         }, 1500);
//     }, []);

//     return (
//         <div className="flex w-full min-h-screen bg-gray-50">
//             {/* Sidebar */}
//             {loading ? <SkeletonSidebar /> : <Sidebar />}

//             <div className="flex-1">
//                 {/* Navbar */}
//                 {loading ? <SkeletonNavbar /> : <Navbar />}

//                 {/* Story Bar */}
//                 <div className="mt-4">
//                     {loading ? <SkeletonStoryBar /> : <StoryBar />}
//                 </div>

//                 {/* Feed */}
//                 <div className="max-w-xl mx-auto mt-6 space-y-6 px-4">
//                     {loading
//                         ? [...Array(3)].map((_, i) => <SkeletonPostCard key={i} />)
//                         : posts.map((p) => <PostCard key={p.id} data={p} />)}
//                 </div>
//             </div>
//         </div>
//     );
// }




{/* <img src={c.img} alt={c.title} className="w-full h-40 object-cover hover:scale-125 transition duration-500"/>
                            <div className="p-3">
                                <div className="font-semibold">{c.title}</div>
                                <div className="text-sm text-gray-700 mt-1 text-justify">{c.desc}</div>
                                <div className="flex flex-col">
                                    <div className="text-xs text-gray-500">2.1k posts</div>
                                    <button className="text-xs mt-1 px-3 py-1 bg-blue-600 rounded text-white hover:bg-blue-700 transition duration-500">Follow</button>
                                </div>
                            </div> */}



                            