"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { EXTERNAL_URLS } from "@/lib/constants";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import TiltedCard from "@/components/tilted-card";
import { GlassProfileCard } from "@/components/glass-profile-card";
import { useState } from "react";

const avatarUrls = [
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=64&h=64&q=80&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=64&h=64&q=80&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=64&h=64&q=80&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&q=80&fit=crop&auto=format",
];

export const HeroSection = () => {
    const [activeTab, setActiveTab] = useState<"viewer" | "host">("viewer");

    return (
        <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden px-4 sm:px-6">
            {/* Spotlight Effect - darker and more ambient */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] mix-blend-screen opacity-40" />
                <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[120px] mix-blend-screen opacity-30 animate-pulse" />
                <div className="absolute bottom-[-20%] left-[20%] w-[700px] h-[700px] bg-blue-500/10 rounded-full blur-[140px] mix-blend-screen opacity-30" />
            </div>

            <div className="container mx-auto relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex flex-col items-center lg:items-start text-center lg:text-left gap-6 min-h-[500px]"
                >
                    {/* Tab Toggle */}
                    <div className={`inline-flex items-center p-1 rounded-full bg-secondary/10 border border-secondary/20 backdrop-blur-sm ${activeTab === "viewer" ? "lg:mt-6" : ""}`}>
                        <button
                            onClick={() => setActiveTab("viewer")}
                            className={`px-5 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
                                activeTab === "viewer"
                                    ? "bg-primary text-primary-foreground shadow-lg"
                                    : "text-muted-foreground hover:text-foreground"
                            }`}
                        >
                            Viewers
                        </button>
                        <button
                            onClick={() => setActiveTab("host")}
                            className={`px-5 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
                                activeTab === "host"
                                    ? "bg-primary text-primary-foreground shadow-lg"
                                    : "text-muted-foreground hover:text-foreground"
                            }`}
                        >
                            Host (Creator)
                        </button>
                    </div>

                    {/* Viewer Content */}
                    {activeTab === "viewer" && (
                        <motion.div
                            key="viewer"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4 }}
                            className="flex flex-col items-center lg:items-start text-center lg:text-left gap-6"
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 text-secondary border border-secondary/20 w-fit backdrop-blur-sm">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                                </span>
                                <span className="text-xs font-bold uppercase tracking-wider">Interactive Live Streaming</span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[1.05] text-transparent bg-clip-text bg-linear-to-b from-foreground to-foreground/70">
                                Join live with <br />
                                <span className="text-primary">your favorite creators</span>
                            </h1>

                            <p className="text-base sm:text-lg text-muted-foreground/80 max-w-xl leading-relaxed font-medium">
                                Don&apos;t just watch—participate. Join the stage with video, interact face-to-face, and be part of the show.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                                <Link
                                    href={EXTERNAL_URLS.EXPLORE}
                                    className="px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-bold text-base hover:shadow-xl hover:shadow-primary/30 transition-all transform hover:-translate-y-1 active:translate-y-0 min-w-[160px] text-center flex items-center justify-center"
                                >
                                    Explore Streams
                                </Link>
                            </div>
                        </motion.div>
                    )}

                    {/* Host Content */}
                    {activeTab === "host" && (
                        <motion.div
                            key="host"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4 }}
                            className="flex flex-col items-center lg:items-start text-center lg:text-left gap-6"
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 text-red-500 border border-red-500/20 w-fit backdrop-blur-sm">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                                </span>
                                <span className="text-xs font-bold uppercase tracking-wider">Start Streaming Today</span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[1.05] text-transparent bg-clip-text bg-linear-to-b from-foreground to-foreground/70">
                                Monetize your <br />
                                <span className="text-primary inline-block min-w-[180px] lg:min-w-[260px]">
                                    <TypeAnimation
                                        sequence={[
                                            'passion',
                                            2000,
                                            'connection',
                                            2000,
                                            'community',
                                            2000,
                                        ]}
                                        wrapper="span"
                                        speed={50}
                                        repeat={Infinity}
                                        cursor={true}
                                    />
                                </span>
                            </h1>

                            <p className="text-base sm:text-lg text-muted-foreground/80 max-w-xl leading-relaxed font-medium">
                                Build your community, earn from tips and subscriptions, and connect with your audience like never before.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                                <Link
                                    href={EXTERNAL_URLS.SIGNUP}
                                    className="px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-bold text-base hover:shadow-xl hover:shadow-primary/30 transition-all transform hover:-translate-y-1 active:translate-y-0 min-w-[160px] text-center flex items-center justify-center"
                                >
                                    Start Streaming
                                </Link>
                            </div>
                        </motion.div>
                    )}

                    <div className="flex items-center gap-4 mt-2 pt-6 border-t border-white/5 w-full justify-center lg:justify-start">
                        <div className="flex -space-x-4">
                            {avatarUrls.map((url, i) => (
                                <Avatar key={i} className="w-10 h-10 border-2 border-background shadow-md">
                                    <AvatarImage src={url} alt={`User ${i + 1}`} className="object-cover" />
                                    <AvatarFallback>U{i + 1}</AvatarFallback>
                                </Avatar>
                            ))}
                        </div>
                        <div className="text-left">
                            <p className="text-foreground font-bold text-sm leading-tight">10k+ active streams</p>
                            <p className="text-muted-foreground text-xs font-medium">Happening right now</p>
                        </div>
                    </div>
                </motion.div>

                {/* Visual Content - Tilted Card */}
                <motion.div
                    initial={{ opacity: 0, x: 30, scale: 0.9 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className={`relative flex justify-center lg:justify-end items-start w-full max-w-md mx-auto lg:max-w-none lg:pr-16 ${activeTab === "viewer" ? "lg:pt-18" : "lg:pt-12"}`}
                >
                    <div className="relative w-full aspect-[3/4] max-w-[352px]">
                        {/* Red Glow Container */}
                        <div className="absolute inset-0 z-0 bg-background rounded-none">
                            <div className="absolute -inset-[1px] bg-linear-to-r from-rose-200/60 via-pink-200/60 to-rose-200/60 dark:from-red-600/50 dark:via-rose-600/50 dark:to-red-600/50 blur-xl opacity-80 animate-pulse rounded-none -z-10" />
                        </div>

                        <TiltedCard
                            imageSrc=""
                            displayOverlayContent={true}
                            overlayContent={<GlassProfileCard />}
                            containerHeight="100%"
                            containerWidth="100%"
                            imageHeight="100%"
                            imageWidth="100%"
                            rotateAmplitude={12}
                            scaleOnHover={1.05}
                            showTooltip={false}
                            className="w-full h-full cursor-pointer"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
