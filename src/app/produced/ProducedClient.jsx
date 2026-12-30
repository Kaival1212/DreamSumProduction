"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ProducedClient() {
    const router = useRouter();

    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94],
            },
        },
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.1,
            },
        },
    };

    const projects = [
        {
            id: 1,
            title: "Goodbye Sunshine",
            subtitle: "Cannes Selected Short Film",
            status: "Produced",
            image: "/goodbyesun.png",
            description: "A powerful short film about knife-crime, seen through the harrowing prism of a mother's grief.",
            year: "2024",
            type: "Short Film",
            director: "Ufuk Gokkaya",
            role: "Writer, Producer",
            achievement: "Cannes Indie Shorts Festival Selected",
            route: "/slate/goodbye-sunshine",
        },
        {
            id: 2,
            title: "Save The Confetti",
            subtitle: "Romantic Comedy Short Film",
            status: "Produced",
            image: "/savetheconfetti.jpeg",
            description: "A proof-of-concept short, based on An Irish Heart — Maria is torn between stability with her fiancé Jamie and the thrill of risk with free-spirited Freddie.",
            year: "2026",
            type: "Short Film",
            role: "Director,Writer,Producer",
            achievement: "Proof-of-concept film for An Irish Heart",
            route: "/produced/save-the-confetti",
        },
    ];

    const handleProjectClick = (route) => {
        if (route) router.push(route);
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "Produced":
                return "bg-green-100 text-green-800 border-green-200";
            default:
                return "bg-gray-100 text-gray-800 border-gray-200";
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    className="absolute top-1/4 left-1/6 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{ duration: 12, repeat: Infinity }}
                />
                <motion.div
                    className="absolute bottom-1/3 right-1/6 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl"
                    animate={{
                        scale: [1.2, 1, 1.2],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{ duration: 10, repeat: Infinity, delay: 3 }}
                />
            </div>

            <motion.div
                className="bg-black text-white py-5 overflow-hidden relative"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
            >
                <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black to-transparent z-10" />
                <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-black to-transparent z-10" />

                <motion.div
                    className="whitespace-nowrap"
                    animate={{ x: [200, -1200] }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                >
                    <span className="text-2xl xl:text-3xl font-light tracking-[0.4em] px-10">
                        Produced • Produced • Produced • Produced • Produced • Produced • Produced •
                    </span>
                </motion.div>
            </motion.div>

            <motion.div
                className="relative z-10 max-w-8xl mx-auto px-6 xl:px-12 py-24"
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
            >
                <motion.div className="text-center mb-20" variants={fadeInUp}>
                    <motion.h1
                        className="text-5xl xl:text-6xl font-light text-gray-800 mb-8 tracking-wide"
                        style={{ fontFamily: 'serif' }}
                    >
                        Produced
                    </motion.h1>
                    <motion.div className="w-32 h-1 bg-amber-400 mx-auto rounded-full mb-8" />
                    <motion.p className="text-2xl xl:text-3xl text-gray-600 font-light max-w-4xl mx-auto">
                        Completed films from Dreamsum Studios — stories brought to the screen.
                    </motion.p>
                </motion.div>

                <motion.div
                    className="grid xl:grid-cols-2 gap-10 max-w-6xl mx-auto"
                    variants={staggerContainer}
                >
                    {projects.map((project) => (
                        <motion.div
                            key={project.id}
                            className="group relative bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/30 overflow-hidden hover:shadow-2xl transition-all duration-500 cursor-pointer"
                            variants={fadeInUp}
                            whileHover={{ y: -10, scale: 1.02 }}
                            onClick={() => handleProjectClick(project.route)}
                        >
                            <div className="relative h-96 overflow-hidden">
                                <motion.img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                                <div className="absolute top-6 right-6">
                                    <span className={`px-4 py-1.5 rounded-full text-sm font-medium border ${getStatusColor(project.status)}`}>
                                        {project.status}
                                    </span>
                                </div>

                                {project.title === "Goodbye Sunshine" && (
                                    <div className="absolute top-6 left-6">
                                        <span className="px-4 py-1.5 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800 border border-yellow-200">
                                            🏆 Awarded
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div className="p-8">
                                <div className="mb-4">
                                    <h3 className="text-2xl font-medium text-gray-800 mb-1 italic" style={{ fontFamily: 'serif' }}>
                                        {project.title}
                                    </h3>
                                    <p className="text-amber-600 font-medium text-base">
                                        {project.subtitle}
                                    </p>
                                </div>

                                <p className="text-gray-600 text-base xl:text-lg mb-4 leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="space-y-3 text-sm text-gray-500">
                                    <div className="flex justify-between">
                                        <span>Year:</span>
                                        <span className="font-medium">{project.year}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Type:</span>
                                        <span className="font-medium">{project.type}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Role:</span>
                                        <span className="font-medium">{project.role}</span>
                                    </div>
                                </div>

                                <div className="absolute inset-0 bg-amber-600/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <div className="text-center text-white p-8">
                                        <h4 className="text-xl font-medium mb-3">{project.title}</h4>
                                        <p className="text-base mb-4">{project.achievement}</p>
                                        <button
                                            className="px-6 py-2.5 bg-white text-amber-600 rounded-lg font-medium text-base hover:bg-gray-100 transition-colors"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleProjectClick(project.route);
                                            }}
                                        >
                                            Learn More
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    className="mt-24 text-center"
                    variants={fadeInUp}
                >
                    <motion.div
                        className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-10 xl:p-12 border border-amber-200 max-w-5xl mx-auto"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.3 }}
                    >
                        <h3 className="text-3xl xl:text-4xl font-light text-gray-800 mb-8" style={{ fontFamily: 'serif' }}>
                            Want to see what's next?
                        </h3>
                        <p className="text-xl xl:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
                            Browse the projects currently in development, or get in touch about investing,
                            collaborating, or distributing our films.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center">
                            <motion.div
                                className="px-10 py-4 bg-amber-600 text-white rounded-lg font-medium text-lg hover:bg-amber-700 transition-colors shadow-lg"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Link href="/slate">
                                    On the Slate
                                </Link>
                            </motion.div>
                            <motion.div
                                className="px-10 py-4 bg-white text-amber-600 rounded-lg font-medium text-lg border border-amber-300 hover:bg-amber-50 transition-colors"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Link href="/contact">
                                    Contact Us
                                </Link>
                            </motion.div>
                        </div>
                    </motion.div>
                </motion.div>

                <motion.div
                    className="flex justify-center items-center mt-24"
                    variants={fadeInUp}
                >
                    <div className="w-24 h-px bg-amber-400"></div>
                    <div className="w-4 h-4 rounded-full bg-amber-400 mx-6"></div>
                    <div className="w-24 h-px bg-amber-400"></div>
                </motion.div>
            </motion.div>
        </div>
    );
}
