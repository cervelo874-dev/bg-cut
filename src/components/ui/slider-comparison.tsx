"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { MoveHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

interface SliderComparisonProps {
    beforeImage: string;
    afterImage: string;
    className?: string;
}

export function SliderComparison({
    beforeImage,
    afterImage,
    className,
}: SliderComparisonProps) {
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isResizing, setIsResizing] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMouseDown = useCallback(() => setIsResizing(true), []);
    const handleTouchStart = useCallback(() => setIsResizing(true), []);

    const handleMove = useCallback(
        (clientX: number) => {
            if (!isResizing || !containerRef.current) return;

            const rect = containerRef.current.getBoundingClientRect();
            const x = clientX - rect.left;
            const percent = Math.min(Math.max((x / rect.width) * 100, 0), 100);
            setSliderPosition(percent);
        },
        [isResizing]
    );

    const handleMouseUp = useCallback(() => setIsResizing(false), []);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => handleMove(e.clientX);
        const handleTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientX);

        if (isResizing) {
            window.addEventListener("mousemove", handleMouseMove);
            window.addEventListener("touchmove", handleTouchMove);
            window.addEventListener("mouseup", handleMouseUp);
            window.addEventListener("touchend", handleMouseUp);
        }

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("touchmove", handleTouchMove);
            window.removeEventListener("mouseup", handleMouseUp);
            window.removeEventListener("touchend", handleMouseUp);
        };
    }, [isResizing, handleMove, handleMouseUp]);

    return (
        <div
            ref={containerRef}
            className={cn(
                "relative w-full overflow-hidden rounded-xl cursor-ew-resize select-none",
                className
            )}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
        >
            {/* Background (After Image - Result) */}
            <img
                src={afterImage}
                alt="After"
                className="absolute inset-0 w-full h-full object-contain pointer-events-none"
            />

            {/* Foreground (Before Image - Original) */}
            <div
                className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none border-r border-white/30"
                style={{ width: `${sliderPosition}%` }}
            >
                <img
                    src={beforeImage}
                    alt="Before"
                    className="absolute top-0 left-0 max-w-none h-full object-contain"
                    style={{ width: containerRef.current?.offsetWidth }}
                />
            </div>

            {/* Slider Handle */}
            <div
                className="absolute top-0 bottom-0 w-[1px] bg-white/30 cursor-ew-resize z-20"
                style={{ left: `${sliderPosition}%` }}
            >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 backdrop-blur-md border border-white/40 rounded-full shadow-[0_0_20px_rgba(0,0,0,0.5)] flex items-center justify-center transition-transform hover:scale-110">
                    <MoveHorizontal className="w-5 h-5 text-white drop-shadow-md" />
                </div>
            </div>

            {/* Labels */}
            <div className="absolute bottom-4 left-4 px-2 py-1 bg-black/50 rounded text-xs text-white pointer-events-none">
                Original
            </div>
            <div className="absolute bottom-4 right-4 px-2 py-1 bg-black/50 rounded text-xs text-white pointer-events-none">
                Removed
            </div>
        </div>
    );
}
