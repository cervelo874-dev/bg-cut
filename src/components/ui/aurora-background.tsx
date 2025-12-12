import { cn } from "@/lib/utils";

export function AuroraBackground() {
    return (
        <div className="fixed inset-0 z-[-1] overflow-hidden bg-background">
            {/* Base Gradient */}
            <div className="absolute inset-0 opacity-40 mix-blend-screen"
                style={{
                    backgroundImage: `radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.15) 0%, rgba(168, 85, 247, 0.05) 40%, rgba(15, 23, 42, 0.0) 80%)`,
                }}
            />

            {/* Moving Beams */}
            <div className="absolute top-[-20%] left-[20%] w-[40vw] h-[150%] bg-neon-purple/20 blur-[120px] animate-aurora-move mix-blend-screen"
                style={{ transformOrigin: 'center center', animationDuration: '25s' }} />

            <div className="absolute top-[-10%] right-[10%] w-[35vw] h-[140%] bg-neon-teal/20 blur-[100px] animate-aurora-move mix-blend-screen"
                style={{ animationDelay: '-10s', animationDuration: '30s', transform: 'rotate(45deg)' }} />

            <div className="absolute bottom-[-20%] left-[30%] w-[50vw] h-[80%] bg-neon-blue/10 blur-[130px] animate-pulse-slow mix-blend-screen"
                style={{ animationDuration: '15s' }} />

            {/* Noise Texture */}
            <div className="noise-bg opacity-[0.03]" />
        </div>
    );
}
