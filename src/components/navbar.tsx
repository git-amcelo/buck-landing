"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import { EXTERNAL_URLS } from "@/lib/constants";

const navLinks = [
    { name: "Home", href: "#" },
    { name: "Features", href: "#features" },
    { name: "For Creators", href: "#work" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
];

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 80);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out pointer-events-none"
            )}
        >
            <div
                className={cn(
                    "mx-auto transition-all duration-700 ease-in-out pointer-events-auto",
                    isScrolled
                        ? "max-w-5xl mt-4 rounded-full shadow-2xl"
                        : "max-w-full mt-0"
                )}
            >
                <div
                    className={cn(
                        "transition-all duration-700 ease-in-out px-4 md:px-8",
                        isScrolled
                            ? "bg-white/10 backdrop-blur-md rounded-full border border-white/10 dark:border-white/5 py-3"
                            : "bg-transparent border-transparent py-6"
                    )}
                >
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <Link href={EXTERNAL_URLS.EXPLORE} className="flex items-center gap-3 group shrink-0 cursor-pointer">
                            <div className="relative w-8 h-8 md:w-10 md:h-10 transition-transform group-hover:scale-110">
                                <Image
                                    src="/buck.svg"
                                    alt="Buck Logo"
                                    fill
                                    className="object-contain dark:hidden"
                                />
                                <Image
                                    src="/buck-dark.svg"
                                    alt="Buck Logo"
                                    fill
                                    className="object-contain hidden dark:block"
                                />
                            </div>
                            <span className="text-xl md:text-2xl font-bold tracking-tighter">Buck</span>
                        </Link>

                        {/* Desktop Links */}
                        <div className="hidden md:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors hover:underline underline-offset-4 cursor-pointer"
                                >
                                    {link.name}
                                </Link>
                            ))}

                            <div className="flex items-center gap-4 border-l pl-4 border-border/50">
                                {mounted && (
                                    <button
                                        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                                        className="p-2 rounded-full hover:bg-secondary/20 transition-colors text-muted-foreground hover:text-foreground cursor-pointer"
                                        aria-label="Toggle theme"
                                    >
                                        {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
                                    </button>
                                )}
                                <Link
                                    href={EXTERNAL_URLS.SIGNUP}
                                    className="px-6 py-2.5 rounded-full bg-primary text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                                >
                                    Start Creating
                                </Link>
                            </div>
                        </div>

                        {/* Mobile Menu Button with Theme Toggle */}
                        <div className="flex items-center gap-4 md:hidden">
                            {mounted && (
                                <button
                                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                                    className="p-2 rounded-full hover:bg-secondary/20 transition-colors"
                                >
                                    {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
                                </button>
                            )}
                            <button
                                className="p-2 text-foreground"
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            >
                                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="fixed top-24 left-4 right-4 z-40 overflow-hidden md:hidden glass dark:glass-dark rounded-2xl border border-white/10 shadow-2xl pointer-events-auto"
                    >
                        <div className="p-6 flex flex-col gap-4">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <Link
                                        href={link.href}
                                        className="block text-lg font-medium py-3 border-b border-white/5 hover:text-primary transition-colors cursor-pointer"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="w-full"
                            >
                                <Link
                                    href={EXTERNAL_URLS.SIGNUP}
                                    className="w-full py-4 mt-2 rounded-xl bg-primary text-primary-foreground font-bold text-lg shadow-lg shadow-primary/25 flex items-center justify-center"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    Start Creating
                                </Link>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
