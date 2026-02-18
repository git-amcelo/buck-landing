"use client";
import { useRef } from "react";
import { Zap, Shield, BarChart3, Globe, Video, Users, Coins, TrendingUp, LucideIcon, ChevronDown } from "lucide-react";
import { ModernHeader } from "@/components/modern-header";
import { cn } from "@/lib/utils";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

const features = [
    {
        icon: Video,
        badge: Zap,
        title: "Join the Stage",
        description: "Don't just watch. Request to join the stream with your camera and interact face-to-face with creators in real time.",
        gradient: "from-red-500 via-rose-500 to-red-600",
        bgGlow: "bg-red-500/20",
        accentColor: "text-red-400",
        solidBg: "bg-red-500",
        iconColor: "text-red-500",
        number: "01",
    },
    {
        icon: Users,
        badge: Globe,
        title: "Thriving Communities",
        description: "Be part of the tribe. Chat, react, and engage in exclusive subscriber-only spaces that feel like home.",
        gradient: "from-blue-500 via-cyan-500 to-sky-400",
        bgGlow: "bg-blue-500/20",
        accentColor: "text-cyan-400",
        solidBg: "bg-blue-500",
        iconColor: "text-blue-500",
        number: "02",
    },
    {
        icon: Coins,
        badge: Shield,
        title: "Direct Tipping",
        description: "Receive instant support from your fans with Buck Coins and secure payouts. No middleman, no delays.",
        gradient: "from-amber-500 via-orange-500 to-yellow-400",
        bgGlow: "bg-orange-500/20",
        accentColor: "text-orange-400",
        solidBg: "bg-orange-500",
        iconColor: "text-orange-500",
        number: "03",
    },
    {
        icon: TrendingUp,
        badge: BarChart3,
        title: "Creator Analytics",
        description: "Track your growth, earnings, and engagement with detailed insights that help you make smarter decisions.",
        gradient: "from-emerald-500 via-green-500 to-teal-400",
        bgGlow: "bg-emerald-500/20",
        accentColor: "text-emerald-400",
        solidBg: "bg-emerald-500",
        iconColor: "text-emerald-500",
        number: "04",
    },
];

const FeatureCard = ({
    feature,
    index,
}: {
    feature: (typeof features)[0];
    index: number;
}) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(cardRef, { amount: 0.4 });

    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -100]);
    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.85, 1, 1, 0.85]);
    const iconScale = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0.5, 1, 1, 0.5]);
    const isEven = index % 2 === 0;

    return (
        <div
            ref={cardRef}
            className="min-h-screen w-full flex items-center justify-center relative snap-start snap-always"
        >
            {/* Background glow for this card */}
            <motion.div
                style={{ opacity }}
                className={cn(
                    "absolute inset-0 pointer-events-none",
                )}
            >
                <div className={cn("absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 rounded-full blur-[200px] opacity-25", feature.bgGlow)} />
            </motion.div>

            <motion.div
                style={{ y, opacity, scale }}
                className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16"
            >
                <div className={cn(
                    "flex flex-col gap-16 items-center",
                    isEven ? "md:flex-row" : "md:flex-row-reverse",
                )}>
                    {/* Icon / Visual Side */}
                    <motion.div
                        style={{ scale: iconScale }}
                        className="flex-1 flex items-center justify-center"
                    >
                        <div className="relative">
                            {/* Clean solid card */}
                            <div className="w-56 h-56 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-white dark:bg-zinc-900 border border-black/5 dark:border-white/10 flex items-center justify-center shadow-xl relative overflow-hidden">
                                <feature.icon className={cn("w-24 h-24 md:w-36 md:h-36 lg:w-44 lg:h-44 relative z-10", feature.iconColor)} strokeWidth={1} />
                                {/* Subtle corner accent */}
                                <div className={cn("absolute top-0 left-0 w-1.5 h-16", feature.solidBg)} />
                                <div className={cn("absolute top-0 left-0 h-1.5 w-16", feature.solidBg)} />
                            </div>
                            {/* Floating badge */}
                            <motion.div
                                animate={isInView ? { y: [0, -8, 0] } : {}}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -top-5 -right-5 w-14 h-14 rounded-xl bg-background border border-border shadow-lg flex items-center justify-center"
                            >
                                <feature.badge className={cn("w-6 h-6", feature.accentColor)} />
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Text Content Side */}
                    <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
                        <motion.span
                            initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                            whileInView={{ opacity: 0.15, x: 0 }}
                            viewport={{ once: true }}
                            className="text-[8rem] md:text-[11rem] font-black text-foreground leading-none absolute -top-12 pointer-events-none select-none"
                        >
                            {feature.number}
                        </motion.span>

                        <div className="relative z-10">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="flex items-center gap-3 mb-6"
                            >
                                <div className={cn("h-2 w-12", feature.solidBg)} />
                                <span className={cn("text-sm font-bold uppercase tracking-widest", feature.accentColor)}>
                                    Feature {feature.number}
                                </span>
                            </motion.div>

                            <motion.h3
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="text-4xl md:text-5xl lg:text-6xl font-black text-foreground tracking-tight leading-[1.1] mb-8"
                            >
                                {feature.title}
                            </motion.h3>

                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: "80px" }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
                                className="h-2 bg-primary mb-8"
                            />

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 }}
                                className="text-lg md:text-xl text-muted-foreground font-medium leading-relaxed max-w-xl"
                            >
                                {feature.description}
                            </motion.p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export const FeaturesSection = () => {
    const sectionRef = useRef<HTMLElement>(null);

    return (
        <section id="features" className="relative bg-background">
            {/* Sticky Header that fades as you scroll into cards */}
            <div className="min-h-[70vh] flex flex-col items-center justify-center relative snap-start">
                <div className="container mx-auto px-6">
                    <ModernHeader
                        title="Built for Creators, Not Just Views"
                        bgText="CREATORS"
                        subtitle="Everything you need to succeed as a modern content creator in the digital era."
                        className="mb-0"
                    />
                </div>
                <motion.div
                    animate={{ y: [0, 12, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-8 flex flex-col items-center gap-2 text-muted-foreground"
                >
                    <span className="text-xs font-medium uppercase tracking-widest">Scroll to explore</span>
                    <ChevronDown className="w-5 h-5" />
                </motion.div>
            </div>

            {/* Full-viewport feature cards */}
            <div ref={sectionRef as any} className="relative">
                {features.map((feature, i) => (
                    <FeatureCard key={i} feature={feature} index={i} />
                ))}
            </div>
        </section>
    );
};
