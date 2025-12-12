"use client";

import React, { useState } from "react";
import { Download, Plus, LayoutTemplate, Loader2, Grip, Check, Image as ImageIcon } from "lucide-react";
import { ProcessedImage } from "@/hooks/use-processor";
import { SliderComparison } from "@/components/ui/slider-comparison";
import { cn } from "@/lib/utils";

interface StudioEditorProps {
    items: ProcessedImage[];
    activeId: string;
    onSelect: (id: string) => void;
    onAddFiles: (files: File[]) => void;
}

type BgType = 'transparent' | 'white' | 'black' | 'checker';

export function StudioEditor({ items, activeId, onSelect, onAddFiles }: StudioEditorProps) {
    const activeItem = items.find(i => i.id === activeId) || items[0];
    const [bgType, setBgType] = useState<BgType>('checker');
    const [showComparison, setShowComparison] = useState(false);

    const handleDownload = () => {
        if (!activeItem?.processedUrl) return;
        const link = document.createElement("a");
        link.href = activeItem.processedUrl;
        link.download = `bgcut-${activeItem.originalFile.name.split('.')[0]}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            onAddFiles(Array.from(e.target.files));
            e.target.value = '';
        }
    };

    if (!activeItem) return null;

    const bgClasses = {
        transparent: "",
        white: "!bg-white",
        black: "!bg-black",
        checker: "!bg-[linear-gradient(45deg,#808080_25%,transparent_25%,transparent_75%,#808080_75%,#808080),linear-gradient(45deg,#808080_25%,transparent_25%,transparent_75%,#808080_75%,#808080)] !bg-[length:20px_20px] !bg-[position:0_0,10px_10px] !bg-white"
    };

    return (
        <div className="fixed inset-0 z-[100] bg-background/90 backdrop-blur-md flex flex-col overflow-hidden animate-in fade-in duration-500">

            {/* Workspace */}
            <div className="flex-1 relative w-full min-h-0 overflow-hidden">
                <div className="absolute inset-4 md:inset-8 flex items-center justify-center">

                    {/* Glass Canvas */}
                    <div className={cn(
                        "relative w-full h-full max-w-6xl mx-auto glass-panel flex items-center justify-center overflow-hidden transition-all duration-300 ring-1 ring-white/10",
                        activeItem.status === 'done' && !showComparison && bgClasses[bgType]
                    )}>

                        {/* Loading */}
                        {activeItem.status === 'processing' && (
                            <div className="flex flex-col items-center gap-4 z-20">
                                <Loader2 className="w-12 h-12 text-neon-purple animate-spin" />
                                <p className="text-white/80 font-light tracking-widest animate-pulse">PROCESSING AI...</p>
                            </div>
                        )}

                        {/* Error */}
                        {activeItem.status === 'error' && (
                            <div className="text-red-400 font-medium z-20">Processing Failed</div>
                        )}

                        {/* Result */}
                        {activeItem.status === 'done' && (
                            showComparison && activeItem.processedUrl ? (
                                <div className="absolute inset-0 p-4 bg-background/50 backdrop-blur-sm">
                                    <SliderComparison
                                        beforeImage={activeItem.originalUrl}
                                        afterImage={activeItem.processedUrl}
                                        className="w-full h-full shadow-2xl border border-white/10"
                                    />
                                </div>
                            ) : (
                                <div className="absolute inset-0 p-8 flex items-center justify-center bg-transparent">
                                    <img
                                        src={activeItem.processedUrl || activeItem.originalUrl}
                                        alt="Result"
                                        className="max-w-full max-h-full object-contain drop-shadow-2xl"
                                    />
                                </div>
                            )
                        )}

                        {/* Top Controls */}
                        <div className="absolute top-4 left-4 right-4 flex justify-between z-30 pointer-events-none">
                            <div className="bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full text-xs text-white/80 border border-white/10 shadow-sm pointer-events-auto">
                                {activeItem.originalFile.name}
                            </div>

                            {activeItem.status === 'done' && (
                                <button
                                    onClick={() => setShowComparison(!showComparison)}
                                    className="bg-black/40 backdrop-blur-md px-4 py-1.5 rounded-full text-xs text-white border border-white/10 hover:bg-white/10 transition-colors flex items-center gap-2 pointer-events-auto cursor-pointer"
                                >
                                    <LayoutTemplate className="w-3 h-3" />
                                    {showComparison ? "Single View" : "Compare"}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="w-full bg-black/40 backdrop-blur-xl border-t border-white/10 p-4 pb-8 md:pb-6 flex flex-col gap-4 z-[101]">

                {/* Thumbnails */}
                {items.length > 0 && (
                    <div className="flex gap-2 overflow-x-auto pb-2 w-full justify-center no-scrollbar">
                        {items.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => onSelect(item.id)}
                                className={cn(
                                    "relative w-12 h-12 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0",
                                    activeId === item.id
                                        ? "border-neon-purple ring-2 ring-neon-purple/50 scale-110"
                                        : "border-white/20 hover:border-white/50 opacity-60 hover:opacity-100"
                                )}
                            >
                                <img src={item.originalUrl} className="w-full h-full object-cover" alt="thumb" />
                                {item.status === 'processing' && <div className="absolute inset-0 bg-black/50 flex items-center justify-center"><Loader2 className="w-4 h-4 animate-spin text-white" /></div>}
                            </button>
                        ))}
                    </div>
                )}

                {/* Controls */}
                <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
                    {/* Add */}
                    <div>
                        <button
                            onClick={() => document.getElementById("add-file-studio")?.click()}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition-all text-xs uppercase tracking-wider font-medium"
                        >
                            <div className="p-1 rounded bg-white/10"><Plus className="w-4 h-4" /></div>
                            Add New
                        </button>
                        <input id="add-file-studio" type="file" className="hidden" accept="image/*" multiple onChange={handleFileInput} />
                    </div>

                    <div className="w-px h-6 bg-white/20 hidden md:block" />

                    {/* Backgrounds */}
                    {!showComparison && (
                        <div className="flex items-center bg-white/5 p-1 rounded-full border border-white/10">
                            {/* Deleted duplicate Transparent toggle here as requested */}
                            <BgToggle type="white" active={bgType === 'white'} onClick={() => setBgType('white')} />
                            <BgToggle type="black" active={bgType === 'black'} onClick={() => setBgType('black')} />
                            <BgToggle type="checker" active={bgType === 'checker'} onClick={() => setBgType('checker')} icon={<Grip className="w-3 h-3 opacity-50" />} />
                        </div>
                    )}

                    <div className="w-px h-6 bg-white/20 hidden md:block" />

                    {/* Download */}
                    <button
                        onClick={handleDownload}
                        disabled={activeItem.status !== 'done'}
                        className="group relative flex items-center gap-2 px-8 py-3 rounded-full bg-neon-purple hover:bg-purple-500 text-white shadow-[0_0_25px_rgba(168,85,247,0.5)] transition-all font-bold text-sm disabled:opacity-50 disabled:shadow-none overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12" />
                        <Download className="w-4 h-4 group-hover:scale-110 transition-transform" />
                        <span>Download High-Res</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

function BgToggle({ type, active, onClick, icon }: { type: BgType, active: boolean, onClick: () => void, icon?: React.ReactNode }) {
    const previewClass = {
        transparent: "border border-white/30",
        white: "bg-white",
        black: "bg-black border border-white/20",
        checker: "bg-[linear-gradient(45deg,#808080_25%,transparent_25%,transparent_75%,#808080_75%,#808080),linear-gradient(45deg,#808080_25%,transparent_25%,transparent_75%,#808080_75%,#808080)] bg-[length:6px_6px] bg-white"
    };

    return (
        <button
            onClick={onClick}
            className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center transition-all",
                active ? "bg-white/20 scale-100" : "hover:bg-white/10 scale-90 opacity-70 hover:opacity-100"
            )}
        >
            {icon ? icon : <div className={cn("w-5 h-5 rounded-full shadow-sm", previewClass[type])} />}
        </button>
    );
}
