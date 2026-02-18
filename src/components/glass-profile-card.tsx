"use client";
import Link from "next/link";
import { EXTERNAL_URLS } from "@/lib/constants";
import Image from "next/image";
import { motion } from "framer-motion";
import { User, Heart, Sparkles, CheckCircle2 } from "lucide-react";

export const GlassProfileCard = () => {
    return (
        <div className="dark:glass-dark p-5 w-full h-full flex flex-col justify-between relative overflow-hidden bg-white dark:bg-black/40 backdrop-blur-2xl border border-gray-100 dark:border-white/10 shadow-2xl">
            {/* Ambient Background Light */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-100/50 dark:bg-primary/10 rounded-full blur-[80px] pointer-events-none mix-blend-screen" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-rose-100/50 dark:bg-rose-500/10 rounded-full blur-[80px] pointer-events-none mix-blend-screen" />

            <div className="relative z-10 w-full pt-1">
                <div className="flex flex-col items-center text-center">
                    <div className="relative mb-4">
                        <div className="w-20 h-20 rounded-full p-[2px] bg-linear-to-tr from-rose-400 via-primary to-blue-400 shadow-xl">
                            <div className="w-full h-full rounded-full bg-zinc-800 border-2 border-white/20 overflow-hidden relative">
                                <Image
                                    src="/Wesley.jpg"
                                    alt="Wesley Profile"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                        <div className="absolute -bottom-2 inset-x-0 flex justify-center">
                            <span className="px-2.5 py-0.5 rounded-full bg-rose-500 text-white text-[9px] font-bold uppercase tracking-widest shadow-lg shadow-rose-500/30 flex items-center gap-1 border border-rose-400/50 backdrop-blur-md">
                                <span className="relative flex h-1.5 w-1.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white"></span>
                                </span>
                                Live
                            </span>
                        </div>
                    </div>

                    <div className="mt-1 space-y-0.5">
                        <div className="flex items-center justify-center gap-1.5">
                            <h3 className="text-lg font-bold text-foreground tracking-tight">Wesley</h3>
                            <CheckCircle2 className="w-4 h-4 text-blue-500 fill-blue-500/10" />
                        </div>
                        <p className="text-xs text-muted-foreground font-medium tracking-wide opacity-80">@wesleyglouchkov</p>
                    </div>
                </div>
            </div>

            <div className="relative z-10 flex-1 flex flex-col items-center justify-center py-2">
                <p className="text-center text-xs font-medium text-foreground/80 leading-relaxed max-w-[220px] mx-auto">
                    Join live with the creators and share your camera as well during the livestream
                </p>
            </div>

            <div className="relative z-10 w-full mb-3">
                <div className="flex items-center justify-center divide-x divide-gray-200 dark:divide-white/5">
                    <div className="px-6 text-center">
                        <p className="text-base font-bold text-foreground tracking-tight">12.5k</p>
                        <p className="text-[9px] text-muted-foreground uppercase tracking-widest font-semibold mt-0.5">Followers</p>
                    </div>
                    <div className="px-6 text-center">
                        <p className="text-base font-bold text-foreground tracking-tight">850</p>
                        <p className="text-[9px] text-muted-foreground uppercase tracking-widest font-semibold mt-0.5">Subscribers</p>
                    </div>
                </div>
            </div>

            <div className="space-y-2 relative z-10 w-full">
                <Link
                    href={EXTERNAL_URLS.CREATOR_PROFILE}
                    className="w-full py-2.5 px-4 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 font-semibold flex items-center justify-center gap-2 group active:scale-[0.98] text-sm"
                >
                    <Sparkles className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
                    Subscribe for $49.00/month
                </Link>
                <Link
                    href={EXTERNAL_URLS.CREATOR_PROFILE}
                    className="w-full py-2.5 px-4 rounded-xl bg-white/50 dark:bg-white/5 hover:bg-white/60 dark:hover:bg-white/10 text-foreground border border-black/5 dark:border-white/10 transition-all duration-300 font-semibold flex items-center justify-center gap-2 backdrop-blur-md active:scale-[0.98] text-sm"
                >
                    <Heart className="w-3.5 h-3.5 text-rose-500" />
                    Follow
                </Link>
            </div>
        </div>
    );
};
