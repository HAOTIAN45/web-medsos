import PostCard from "../molecules/PostCard";

export default function Feed({ posts }) {
    return (
        <div className="max-w-xl w-full mb-8">
            {posts.map((p, i) => (
                <PostCard post={p} key={i}/>
            ))}
        </div>
    )
}
