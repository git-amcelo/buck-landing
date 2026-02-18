"use client";
import { ModernHeader } from "@/components/modern-header";
import { motion } from "framer-motion";
import { Monitor, Smartphone, CreditCard } from "lucide-react";
import Image from "next/image";

const showcaseItems = [
    {
        title: "Interactive Viewing",
        subtitle: "Join streams live with your camera — not just a viewer, a participant.",
        image: "/images/features/interactive.jpg",
        icon: Smartphone,
        label: "MOBILE FRIENDLY",
        accent: "bg-red-500",
        accentText: "text-red-400",
    },
    {
        title: "Creator Hub",
        subtitle: "Manage your community, earnings, and analytics all in one dashboard.",
        image: "/images/features/creator-hub.png",
        icon: Monitor,
        label: "DASHBOARD",
        accent: "bg-primary",
        accentText: "text-primary",
    },
    {
        title: "Direct Payouts",
        subtitle: "Instant payouts to your bank. No middleman, no waiting.",
        image: "/images/features/revenue.png",
        icon: CreditCard,
        label: "PAYMENTS",
        accent: "bg-emerald-500",
        accentText: "text-emerald-400",
        imageScale: "scale-[1.3]",
    },
];

export const ShowcaseSection = () => {
    return (
        <section id="work" className="py-24 relative overflow-hidden bg-background">
            <div className="container mx-auto px-6">
                <ModernHeader
                    title="Experience Everywhere"
                    bgText="SHOWCASE"
                    subtitle="A seamless, interactive experience across all your favorite devices."
                    className="mb-10"
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
                    {showcaseItems.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.15, ease: [0.23, 1, 0.32, 1] }}
                            className="group relative flex flex-col bg-white dark:bg-zinc-900/60 border border-black/5 dark:border-white/5 overflow-hidden cursor-pointer"
                        >
                            {/* Image area - Top */}
                            <div className="relative w-full h-48 overflow-hidden">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className={`object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${item.imageScale || ""}`}
                                />
                                {/* Dark overlay that lightens on hover */}
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />

                                {/* Top-left label badge */}
                                <div className="absolute top-4 left-4 flex items-center gap-2">
                                    <div className={`w-2 h-2 rounded-full ${item.accent}`} />
                                    <span className="text-white/90 text-[10px] font-bold uppercase tracking-[0.2em]">
                                        {item.label}
                                    </span>
                                </div>
                            </div>

                            {/* Content area - Bottom */}
                            <div className="p-6 flex flex-col grow">
                                {/* Icon + Title row */}
                                <div className="flex items-start gap-3 mb-3">
                                    <div className={`w-10 h-10 shrink-0 flex items-center justify-center border border-black/5 dark:border-white/10 ${item.accent}/10`}>
                                        <item.icon className={`w-5 h-5 ${item.accentText}`} strokeWidth={1.5} />
                                    </div>
                                    <h3 className="text-xl font-black text-foreground tracking-tight leading-tight">
                                        {item.title}
                                    </h3>
                                </div>

                                {/* Accent bar */}
                                <div className={`h-1 w-10 ${item.accent} mb-4 transition-all duration-500 group-hover:w-16`} />

                                {/* Description */}
                                <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                                    {item.subtitle}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
