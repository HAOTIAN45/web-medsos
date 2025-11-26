import Navbar from "../organisms/Navbar";
import Sidebar from "../organisms/Sidebar";
import StoryList from "../organisms/StoryList";
import Feed from "../organisms/Feed";
import Suggestions from "../organisms/Suggestions";
import MobileNav from "../molecules/MobileNav";
import { Outlet, useLocation } from "react-router";
import { AnimatePresence } from "framer-motion";

const dummyStories = [
  { username: "Dewi", avatar: "assets/stories/author-1.jpg" },
  { username: "Budi", avatar: "assets/stories/author-2.jpg" },
  { username: "Rizky", avatar: "assets/stories/author-3.jpg" },
  { username: "Dewi", avatar: "assets/stories/author-4.jpg" },
  { username: "Budi", avatar: "assets/stories/author-5.jpg" },
  { username: "Rizky", avatar: "assets/stories/author-6.jpg" },
  { username: "Budi", avatar: "assets/stories/author-7.png" },
  { username: "Dewi", avatar: "assets/hero-img.webp" },
  { username: "Rizky", avatar: "assets/stories/author-2.jpg" },
  { username: "Dewi", avatar: "assets/stories/author-3.jpg" },
  { username: "Budi", avatar: "assets/stories/author-4.jpg" },
  { username: "Rizky", avatar: "assets/stories/author-5.jpg" },
];

const dummyPosts = [
  {
    user: { username: "Dewi", avatar: "assets/stories/author-6.jpg" },
    content: "Hari ini adalah hari yang indah 🌿",
    date: "2 mins ago",
  },
  {
    user: { username: "Rizky", avatar: "assets/stories/author-5.jpg" },
    content: "Belajar coding + kopi ☕",
    date: "10 mins ago",
  },
  {
    user: { username: "Dewi", avatar: "assets/stories/author-4.jpg" },
    content: "Hari ini adalah hari yang indah 🌿",
    date: "2 mins ago",
  },
  {
    user: { username: "Rizky", avatar: "assets/stories/author-3.jpg" },
    content: "Belajar coding + kopi ☕",
    date: "10 mins ago",
  },
  {
    user: { username: "Dewi", avatar: "assets/stories/author-2.jpg" },
    content: "Hari ini adalah hari yang indah 🌿",
    date: "2 mins ago",
  },
  {
    user: { username: "Rizky", avatar: "assets/stories/author-1.jpg" },
    content: "Belajar coding + kopi ☕",
    date: "10 mins ago",
  },
  {
    user: { username: "Dewi", avatar: "assets/hero-img.webp" },
    content: "Hari ini adalah hari yang indah 🌿",
    date: "2 mins ago",
  },
  {
    user: { username: "Rizky", avatar: "assets/hero-img.webp" },
    content: "Belajar coding + kopi ☕",
    date: "10 mins ago",
  },
];

const dummySuggested = [
  { username: "Siska", avatar: "assets/stories/author-1.jpg" },
  { username: "Rani", avatar: "assets/stories/author-2.jpg" },
  { username: "Rizky", avatar: "assets/stories/author-3.jpg" },
  { username: "Hanna", avatar: "assets/stories/author-4.jpg" },
  { username: "Ayu", avatar: "assets/stories/author-5.jpg" },
  { username: "Angga", avatar: "assets/stories/author-6.jpg" },
  { username: "Vincent", avatar: "assets/stories/author-3.jpg" },
  { username: "Naomi", avatar: "assets/stories/author-2.jpg" },
  { username: "Jessica", avatar: "assets/stories/author-1.jpg" },
];

export default function Dashboard() {
  const location = useLocation();

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      <div className="flex justify-center">
        <Sidebar />

        <main className="flex gap-10 w-full max-w-6xl px-6">
          <div className="flex flex-col gap-6 flex-1">
            {/* <StoryList stories={dummyStories} />
            <Feed posts={dummyPosts} /> */}
            <AnimatePresence mode="wait">
              <Outlet key={location.pathname} />
            </AnimatePresence>
          </div>

        </main>
        <Suggestions users={dummySuggested} />
      </div>
      <MobileNav />
    </div>
  );
}