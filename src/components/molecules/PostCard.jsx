import Avatar from "../atoms/Avatar";
import IconButton from "../atoms/IconButton";
import { FaHeart, FaRegComment, FaShare } from "react-icons/fa";
import { motion } from "framer-motion";

export default function PostCard({ post, user }) {
    const data = post || { user };
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.50 }}
            className="bg-white rounded-2xl shadow-sm border p-4 mb-6 max-w-xl w-full"
        >
            <div className="flex items-center gap-3 mb-4">
                <Avatar src={data?.user?.avatar} size="45px" />
                <div>
                    <h3 className="font-semibold">{data?.user?.username}</h3>
                    <p className="text-gray-500 text-sm">{data?.date || " "}</p>
                </div>
            </div>

            <p className="mb-3">{data?.content}</p>

            <div className="flex gap-4">
                <IconButton icon={<FaHeart />} />
                <IconButton icon={<FaRegComment />} />
                <IconButton icon={<FaShare />} />
            </div>
        </motion.div>
    )
}


// export default function PostCard({ username, content }) {
//     return (
//         <div className="bg-white p-5 rounded-xl shadow-sm">
//             <p className="font-semibold text-primary">{username}</p>
//             <p className="mt-2">{content}</p>
//         </div>
//     )
// }
