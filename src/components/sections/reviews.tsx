"use client";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { ModernHeader } from "@/components/modern-header";
import Marquee from "@/components/ui/marquee";

const reviews = [
    {
        name: "Alex Johnson",
        role: "Live Streamer",
        content: "Buck has completely changed how I interact with my fans. The streaming quality is unmatched and tips are instant.",
        rating: 5,
    },
    {
        name: "Sarah Williams",
        role: "Musician",
        content: "The best platform for creators. I can finally monetize my performances directly and connect with my audience.",
        rating: 5,
    },
    {
        name: "Michael Chen",
        role: "Super Fan",
        content: "I love that I can actually hop on stream and talk to my favorite creators. It feels so much more personal!",
        rating: 5,
    },
    {
        name: "Jessica Miller",
        role: "Lifestyle Vlogger",
        content: "The low latency is a game changer. I can finally have real-time dance competitions with my viewers!",
        rating: 5,
    },
    {
        name: "David Park",
        role: "Tech Expert",
        content: "Buck's monetization tools are the best in the industry. I've doubled my income since switching.",
        rating: 5,
    },
    {
        name: "Emma Stone",
        role: "Artist",
        content: "Sharing my creative process has never been easier. The community here is incredibly supportive.",
        rating: 5,
    },
];

export const ReviewsSection = () => {
    return (
        <section id="reviews" className="py-24 relative overflow-hidden bg-background">
            <div className="container mx-auto px-6 mb-2">
                <ModernHeader
                    title="What Creators Say"
                    bgText="REVIEWS"
                    subtitle="Join thousands of creators who are building their future on Buck."
                />
            </div>

            <div className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-lg bg-background py-12 gap-y-12">
                <Marquee pauseOnHover className="[--duration:60s]">
                    {reviews.slice(0, 4).map((review, i) => (
                        <div
                            key={i}
                            className="relative w-80 cursor-pointer overflow-hidden rounded-xl border p-6 bg-secondary/5 border-white/5 hover:border-white/10 transition-all duration-300 mx-4"
                        >
                            <div className="flex flex-row items-center gap-2">
                                <div className="flex flex-col">
                                    <figcaption className="text-sm font-semibold dark:text-white">
                                        {review.name}
                                    </figcaption>
                                    <p className="text-xs font-medium dark:text-white/40">{review.role}</p>
                                </div>
                            </div>
                            <blockquote className="mt-4 text-sm leading-relaxed text-muted-foreground">{review.content}</blockquote>
                            <div className="flex gap-1 mt-4 text-yellow-500">
                                {[...Array(5)].map((_, starIndex) => (
                                    <Star key={starIndex} size={14} fill={starIndex < review.rating ? "currentColor" : "none"} className={starIndex >= review.rating ? "text-muted-foreground/30" : ""} />
                                ))}
                            </div>
                        </div>
                    ))}
                </Marquee>

                <Marquee reverse pauseOnHover className="[--duration:75s]">
                    {reviews.slice(2).concat(reviews.slice(0, 2)).map((review, i) => (
                        <div
                            key={i}
                            className="relative w-80 cursor-pointer overflow-hidden rounded-xl border p-6 bg-secondary/5 border-white/5 hover:border-white/10 transition-all duration-300 mx-4"
                        >
                            <div className="flex flex-row items-center gap-2">
                                <div className="flex flex-col">
                                    <figcaption className="text-sm font-semibold dark:text-white">
                                        {review.name}
                                    </figcaption>
                                    <p className="text-xs font-medium dark:text-white/40">{review.role}</p>
                                </div>
                            </div>
                            <blockquote className="mt-4 text-sm leading-relaxed text-muted-foreground">{review.content}</blockquote>
                            <div className="flex gap-1 mt-4 text-yellow-500">
                                {[...Array(5)].map((_, starIndex) => (
                                    <Star key={starIndex} size={14} fill={starIndex < review.rating ? "currentColor" : "none"} className={starIndex >= review.rating ? "text-muted-foreground/30" : ""} />
                                ))}
                            </div>
                        </div>
                    ))}
                </Marquee>

                <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background dark:from-background"></div>
                <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background dark:from-background"></div>
            </div>
        </section>
    );
};
