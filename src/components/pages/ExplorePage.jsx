import PageTransition from "../atoms/PageTransition"

const tags = [
    "Technology", "Design", "Art", "Music", "Travel", "Food", "Education", "Science", "Health", "Sports", "Photography", "Gaming", "Startup", "AI", "ReactJS", "TailwindCSS", "UI/UX", "Product", "Career", "Books",
];

const description = [
    "Innovations and tools driving progress across idustries, shaping the future of human interaction and efficiency.",
    "The practice of plaining and creating functional, aesthetically pleasing, solutions for products, services, and spaces.",
    "The expression of human creative skill and imagination, producing works for their beauty or emotional power.",
    "An auditory art from using organized sounds, rhythm, melody, and hammony to express emotion and tell stories.",
    "The act of moving from one place to another, often to explore new cultures, landscapes, and personal growth.",
    "Substances consumed for nutritional or pleasure purposes, reflecting diverse global cuisines and culinary traditions.",
    "The process of acquiring knowledge, skills, values, and understanding through teaching, training, and learning experiences.",
    "The systematic pursuit and organization og knowledge about the natural and physical world through observation.",
    "A state of complete physical, mental, and social well-being, focusing on fitness, nutrition, and disease prevention.",
    "Activities involving physical exertion and skill, often played competitively for entertainment or physical fitness.",
    "The art, application, and practice of creating durable images by recording light or other electromagnetic radiation.",
    "Playing electronic games on various platforms for entertainment, competition, or social interaction in virtual worlds.",
    "A newly formed company or venture in its inital stages, typically aiming to develop a unique product or service.",
    "Artificial Intelligence: systems simulating human intelligence processes like learning, reasoning, and problem-solving.",
    "A popular JavaScript library for building UI, focused on declaratives components and efficient front-end development.",
    "A utility-first CSS framework for rapidly building custom designs directly in your HTML markup, emphasizing speed.",
]

const sampleCards = Array.from({ length: 16 }).map((_, i) => ({
    id: i,
    title: `${tags[i % tags.length]} - Trend #${i + 1}`,
    img: `/assets/explore/image-${(i) + 1}.jpg`,
    desc: `${description[i % tags.length]}`
    // desc: "Discover posts, creators and collection from the community. Tap to explore more details and trends"
}));

export default function ExplorePage() {
    return (
        <PageTransition>
            <div className="space-y-4 mt-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold">Explore</h2>
                    <div className="text-sm text-gray-500">Trending topics and creators</div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                    {sampleCards.map((c) => (
                        <article key={c.id} className="flex flex-col justify-between bg-white rounded-xl overflow-hidden shadow-blue-300 shadow-2xl mb-4">
                            <div>
                                <img
                                    src={c.img}
                                    alt={c.title}
                                    className="w-full h-40 object-cover hover:scale-125 transition duration-500"
                                />
                                <div className="p-3">
                                    <div className="font-semibold">{c.title}</div>
                                    <div className="text-sm text-gray-700 mt-1 text-justify">
                                        {c.desc}
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between p-3 pt-0">
                                <div className="text-xs text-gray-500">2.1k posts</div>
                                <button className="text-xs mt-1 px-3 py-1 bg-blue-600 rounded text-white hover:bg-blue-700 transition duration-500">Follow</button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </PageTransition>
    )
}