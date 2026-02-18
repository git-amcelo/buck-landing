"use client";

import type React from "react";
import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface TiltedCardProps {
    imageSrc: string;
    altText?: string;
    captionText?: string;
    containerHeight?: string;
    containerWidth?: string;
    imageHeight?: string;
    imageWidth?: string;
    rotateAmplitude?: number;
    scaleOnHover?: number;
    showMobileWarning?: boolean;
    showTooltip?: boolean;
    displayOverlayContent?: boolean;
    overlayContent?: React.ReactNode;
    className?: string;
    noBorderRadius?: boolean;
}

export default function TiltedCard({
    imageSrc,
    altText = "Tilted card image",
    captionText = "",
    containerHeight = "300px",
    containerWidth = "100%",
    imageHeight = "300px",
    imageWidth = "300px",
    rotateAmplitude = 12,
    scaleOnHover = 1.1,
    showMobileWarning = true,
    showTooltip = true,
    displayOverlayContent = false,
    overlayContent,
    className,
    noBorderRadius = false,
}: TiltedCardProps) {
    const ref = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [rotateAmplitude, -rotateAmplitude]), {
        stiffness: 200,
        damping: 30,
    });
    const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-rotateAmplitude, rotateAmplitude]), {
        stiffness: 200,
        damping: 30,
    });
    const scale = useSpring(1, { stiffness: 200, damping: 30 });
    const opacity = useSpring(0);
    const rotateFigcaption = useSpring(0, {
        stiffness: 350,
        damping: 30,
        mass: 1,
    });

    const [lastY, setLastY] = useState(0);

    function handleMouse(e: React.MouseEvent<HTMLDivElement>) {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();
        const offsetX = e.clientX - rect.left - rect.width / 2;
        const offsetY = e.clientY - rect.top - rect.height / 2;

        const rotationX = (offsetY / (rect.height / 2));
        const rotationY = (offsetX / (rect.width / 2));

        x.set(rotationY);
        y.set(rotationX);

        const velocityY = offsetY - lastY;
        rotateFigcaption.set(-velocityY * 0.6);
        setLastY(offsetY);
    }

    function handleMouseEnter() {
        scale.set(scaleOnHover);
        opacity.set(1);
    }

    function handleMouseLeave() {
        opacity.set(0);
        scale.set(1);
        rotateX.set(0);
        rotateY.set(0);
        rotateFigcaption.set(0);
        x.set(0);
        y.set(0);
    }

    return (
        <figure
            ref={ref}
            className={cn("relative z-10 flex flex-col items-center justify-center", className)}
            style={{
                height: containerHeight,
                width: containerWidth,
                perspective: "1000px",
            }}
            onMouseMove={handleMouse}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <motion.div
                className={cn(
                    "relative z-10 overflow-hidden bg-gradient-to-br from-card-blue/30 to-card/10 border border-white/20 shadow-xl backdrop-blur-md",
                    !noBorderRadius && "rounded-xl"
                )}
                style={{
                    width: imageWidth,
                    height: imageHeight,
                    rotateX,
                    rotateY,
                    scale,
                }}
            >
                <motion.div
                    className="absolute inset-0 z-20"
                    style={{
                        background: "linear-gradient(120deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 100%)",
                        opacity: opacity, // subtle shine effect
                    }}
                />

                {displayOverlayContent && overlayContent && (
                    <div className="absolute inset-0 z-30 flex flex-col">
                        {overlayContent}
                    </div>
                )}

                {/* If image source is provided, use it, otherwise use fallback or nothing if it's meant to be a content card */}
                {imageSrc && (
                    <motion.img
                        src={imageSrc}
                        alt={altText}
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                )}
            </motion.div>

            {showTooltip && (
                <motion.figcaption
                    className="pointer-events-none absolute left-0 top-0 hidden rounded-[4px] bg-white px-[10px] py-[4px] text-[10px] text-[#2d2d2d] opacity-0 sm:block"
                    style={{
                        x,
                        y,
                        opacity,
                        rotate: rotateFigcaption,
                    }}
                >
                    {captionText}
                </motion.figcaption>
            )}
        </figure>
    );
}
