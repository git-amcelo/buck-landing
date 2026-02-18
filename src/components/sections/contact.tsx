"use client";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { ModernHeader } from "@/components/modern-header";
import { EXTERNAL_URLS } from "@/lib/constants";
import Link from "next/link";

export const ContactSection = () => {
    return (
        <section id="contact" className="py-24 relative overflow-hidden bg-background">
            <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10 max-w-4xl text-center">
                <ModernHeader
                    title="Ready to Get Started?"
                    bgText="JOIN US"
                    subtitle="Join the next generation of interactive live streaming."
                />

                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="dark:glass-dark p-12 rounded-none border border-black/5 dark:border-white/10 bg-white dark:bg-zinc-900/50 backdrop-blur-xl shadow-2xl text-left"
                >
                    <div className="flex justify-start mb-8">
                        <div className="p-4 rounded-none bg-primary/20 text-primary">
                            <Zap size={48} />
                        </div>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">Join the creator revolution.</h2>
                    <p className="text-lg text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                        Start streaming today and be part of the future of interactive live content.
                    </p>

                    <Link
                        href={EXTERNAL_URLS.EXPLORE}
                        className="inline-block px-10 py-4 rounded-none bg-primary text-primary-foreground font-bold text-lg hover:shadow-xl hover:shadow-primary/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                    >
                        Explore Streams
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};
