import PageTransition from "../atoms/PageTransition";
import StoryList from "../organisms/StoryList";
import Feed from "../organisms/Feed";

const dummyStories = [
  { username: "Dewi", avatar: "assets/stories/author-1.jpg" },
  { username: "Rani", avatar: "assets/stories/author-2.jpg" },
  { username: "Rizky", avatar: "assets/stories/author-3.jpg" },
  { username: "Hanna", avatar: "assets/stories/author-4.jpg" },
  { username: "Siska", avatar: "assets/stories/author-5.jpg" },
  { username: "Angga", avatar: "assets/stories/author-6.jpg" },
  { username: "Grace", avatar: "assets/stories/author-7.png" },
  { username: "Iqbal", avatar: "assets/hero-img.webp" },
  { username: "Jessica", avatar: "assets/stories/author-2.jpg" },
  { username: "Vincent", avatar: "assets/stories/author-3.jpg" },
  { username: "Ayu", avatar: "assets/stories/author-4.jpg" },
  { username: "Naomi", avatar: "assets/stories/author-5.jpg" },
];

const dummyPosts = [
  {
    user: { username: "Rangga", avatar: "assets/stories/author-6.jpg" },
    content: "Hari ini adalah hari yang indah 🌿",
    date: "2 mins ago",
  },
  {
    user: { username: "Dewi", avatar: "assets/stories/author-5.jpg" },
    content: "Belajar coding + kopi ☕",
    date: "10 mins ago",
  },
  {
    user: { username: "Siska", avatar: "assets/stories/author-4.jpg" },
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
    user: { username: "Naomi", avatar: "assets/stories/author-1.jpg" },
    content: "Belajar coding + kopi ☕",
    date: "10 mins ago",
  },
  {
    user: { username: "Vincent", avatar: "assets/hero-img.webp" },
    content: "Hari ini adalah hari yang indah 🌿",
    date: "2 mins ago",
  },
  {
    user: { username: "Laura", avatar: "assets/stories/author-7.png" },
    content: "Belajar coding + kopi ☕",
    date: "10 mins ago",
  },
];

export default function HomePage() {
  return (
    <PageTransition>
      <div className="flex flex-col gap-10 w-full max-w-6xl mx-auto">
        <div className="w-full">
          <StoryList stories={dummyStories} />
        </div>
        <div className="w-full">
          <Feed posts={dummyPosts} />
        </div>
      </div>
    </PageTransition>
  )
}