"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ModernHeaderProps {
    title: string;
    subtitle?: string;
    bgText?: string;
    className?: string;
}

export const ModernHeader = ({ title, subtitle, bgText, className }: ModernHeaderProps) => {
    return (
        <div className={cn("relative mb-24 flex flex-col items-start overflow-visible select-none", className)}>
            {/* Background Watermark Text - Extra large and very faint */}
            <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 0.03 }}
                viewport={{ once: true }}
                className="absolute -top-16 -left-8 text-7xl md:text-9xl lg:text-[12rem] font-bold text-foreground pointer-events-none whitespace-nowrap z-0 tracking-tighter"
            >
                {bgText || title}
            </motion.div>

            {/* Main Content Container */}
            <div className="relative z-10 w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                    className="flex flex-col items-start"
                >
                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-[1000] tracking-tight text-foreground leading-[1.1] max-w-4xl">
                        {title}
                    </h2>

                    {/* Thick Blue Accent Bar under the first part of the title */}
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "120px" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
                        className="h-3 bg-primary mt-6 mb-2"
                    />
                </motion.div>

                {subtitle && (
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="mt-8 text-muted-foreground text-lg md:text-xl font-medium max-w-2xl leading-relaxed opacity-80"
                    >
                        {subtitle}
                    </motion.p>
                )}
            </div>
        </div>
    );
};
