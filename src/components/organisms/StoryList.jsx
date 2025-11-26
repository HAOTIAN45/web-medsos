import { motion } from "framer-motion";

export default function StoryList({ stories }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.50 }}
            className="flex gap-4 overflow-x-auto py-4 scrollbar-hide md:px-0 max-w-[380px] md:max-w-2xl lg:max-w-3xl"
        >
            {stories.map((s, i) => (
                <div
                    key={i}
                    className="flex flex-col items-center min-w-[60px] md:min-w-20"
                >
                    <img
                        src={s.avatar}
                        alt="story"
                        className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-blue-500 object-cover"
                    />
                    <p className="mt-1 text-xs md:text-sm line-clamp-1 text-center">
                        {s.username}
                    </p>
                </div>
            ))}
        </motion.div>
    )
}