"use client";

import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface DropzoneProps {
    onFileSelect?: (files: File[]) => void;
}

export function Dropzone({ onFileSelect }: DropzoneProps) {
    const [isDragActive, setIsDragActive] = useState(false);

    const handleDragEnter = useCallback((e: React.DragEvent) => { e.preventDefault(); e.stopPropagation(); setIsDragActive(true); }, []);
    const handleDragLeave = useCallback((e: React.DragEvent) => { e.preventDefault(); e.stopPropagation(); setIsDragActive(false); }, []);
    const handleDragOver = useCallback((e: React.DragEvent) => { e.preventDefault(); e.stopPropagation(); }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            onFileSelect?.(Array.from(e.dataTransfer.files));
        }
    }, [onFileSelect]);

    const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            onFileSelect?.(Array.from(e.target.files));
        }
    }, [onFileSelect]);

    return (
        <div className="w-full h-full min-h-[100vh] flex items-center justify-center relative overflow-hidden">
            {/* Main Interactive Zone */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, -10, 0],
                }}
                transition={{
                    duration: 0.8,
                    y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                }}
                className="relative flex items-center justify-center"
            >
                <div
                    className={cn(
                        "relative flex flex-col items-center justify-center cursor-pointer transition-all duration-500",
                        "w-[280px] h-[280px] rounded-full",
                        "border border-white/10 backdrop-blur-xl bg-white/5",
                        "shadow-[0_0_60px_-15px_rgba(168,85,247,0.3)]",
                        isDragActive ? "scale-110 shadow-[0_0_100px_-10px_rgba(168,85,247,0.6)] border-white/30 bg-white/10" : "hover:scale-105 hover:bg-white/10"
                    )}
                    onDragEnter={handleDragEnter}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => document.getElementById("file-upload")?.click()}
                >
                    {/* Pulsing Rings */}
                    {!isDragActive && (
                        <>
                            <div className="absolute inset-0 rounded-full border border-white/5 animate-ping opacity-20" style={{ animationDuration: '3s' }} />
                            <div className="absolute inset-[-20px] rounded-full border border-white/5 animate-pulse-slow opacity-30" />
                        </>
                    )}

                    {/* Icon & Text */}
                    <div className="flex flex-col items-center gap-4 z-10 p-6 text-center">
                        <motion.div
                            animate={isDragActive ? { scale: 1.2, rotate: 180 } : { scale: 1, rotate: 0 }}
                            transition={{ type: "spring", stiffness: 200 }}
                        >
                            {isDragActive ? (
                                <Sparkles className="w-12 h-12 text-neon-purple drop-shadow-glow" />
                            ) : (
                                <Upload className="w-10 h-10 text-white/70" />
                            )}
                        </motion.div>

                        <div className="space-y-1">
                            <p className="text-lg font-medium text-white tracking-wide">
                                {isDragActive ? "Drop to Magic" : "Drop Image"}
                            </p>
                            <p className="text-xs text-white/40 uppercase tracking-widest">
                                or click to browse
                            </p>
                        </div>
                    </div>

                    <input id="file-upload" type="file" className="hidden" accept="image/*" multiple onChange={handleFileInput} />
                </div>
            </motion.div>
        </div>
    );
}
