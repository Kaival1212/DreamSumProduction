"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function SaveTheConfettiClient() {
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

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    className="absolute top-1/4 left-1/6 w-96 h-96 bg-rose-200/20 rounded-full blur-3xl"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{ duration: 12, repeat: Infinity }}
                />
                <motion.div
                    className="absolute bottom-1/3 right-1/6 w-80 h-80 bg-amber-200/20 rounded-full blur-3xl"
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
                        Save The Confetti • Save The Confetti • Save The Confetti • Save The Confetti •
                    </span>
                </motion.div>
            </motion.div>

            <main className="relative z-10 max-w-8xl mx-auto px-6 xl:px-12 py-24">
                <header className="text-center mb-20">
                    <motion.h1
                        className="text-5xl xl:text-6xl font-light text-gray-800 mb-8 tracking-wide italic"
                        style={{ fontFamily: 'serif' }}
                    >
                        Save The Confetti
                    </motion.h1>
                    <motion.div className="w-32 h-1 bg-rose-400 mx-auto rounded-full mb-8" />
                    <motion.p className="text-2xl xl:text-3xl text-gray-600 font-light">
                        A proof-of-concept short film based on An Irish Heart
                    </motion.p>
                </header>

                <motion.div className="text-center mb-16" variants={fadeInUp}>
                    <span className="px-6 py-3 rounded-full text-lg xl:text-xl font-medium bg-green-100 text-green-800 border-2 border-green-300 inline-flex items-center">
                        Produced
                    </span>
                </motion.div>

                <section className="grid xl:grid-cols-2 gap-16 items-start" variants={staggerContainer}>
                    <motion.article
                        className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 overflow-hidden"
                        variants={fadeInUp}
                    >
                        <img
                            src="/savetheconfetti.jpeg"
                            alt="Save The Confetti - Official Poster"
                            className="w-full h-auto object-cover"
                        />
                    </motion.article>

                    <motion.div className="space-y-10" variants={staggerContainer}>
                        <motion.section
                            className="bg-white/70 backdrop-blur-sm rounded-xl shadow-lg border border-white/30 p-8 xl:p-10"
                            variants={fadeInUp}
                        >
                            <h2 className="text-3xl font-medium text-gray-800 mb-4" style={{ fontFamily: 'serif' }}>
                                Synopsis
                            </h2>
                            <div className="text-gray-700 text-lg xl:text-xl leading-relaxed space-y-6">
                                <p>
                                    This is a short proof-of-concept film about Maria, a 30-something Irish
                                    actress and aspiring writer whose love life is hit by a whirlwind.
                                </p>
                                <p>
                                    At first exciting, her relationship with Jamie, her loveable but
                                    eccentric fiancé starts to wobble when he loses his job. With her need
                                    for both security and artistic fulfilment, Maria starts to doubt their
                                    life together.
                                </p>
                                <p>
                                    When Jamie goes to Italy to help his Nonna, Maria has space to think.
                                    And when Freddie, a laid-back Irish musician with big dreams knocks at
                                    Maria&apos;s door, she&apos;s drawn to his laid back confidence and free
                                    spirit.
                                </p>
                                <p>
                                    Torn between stability with Jamie and the thrill of risk with Freddie,
                                    Maria is conflicted. What will she do?
                                </p>
                                <p className="font-medium">
                                    Based on <em className="italic">An Irish Heart</em>, this film has now
                                    been produced.
                                </p>
                            </div>
                        </motion.section>

                    </motion.div>
                </section>

                <motion.div
                    className="mt-20 text-center"
                    variants={fadeInUp}
                >
                    <motion.button
                        onClick={() => router.push('/produced')}
                        className="px-10 py-4 bg-rose-500 text-white rounded-lg font-medium text-lg hover:bg-rose-600 transition-colors shadow-lg"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        aria-label="Return to Produced films"
                    >
                        ← Back to Produced
                    </motion.button>
                </motion.div>

                <motion.div
                    className="flex justify-center items-center mt-20"
                    variants={fadeInUp}
                >
                    <div className="w-24 h-px bg-rose-400"></div>
                    <div className="w-4 h-4 rounded-full bg-rose-400 mx-6"></div>
                    <div className="w-24 h-px bg-rose-400"></div>
                </motion.div>
            </main>
        </div>
    );
}
