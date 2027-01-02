import { useEffect, useState } from "react";

export interface CursorTarget {
    x: number;
    y: number;
    label?: string;
    clicking?: boolean;
    rect?: { left: number; top: number; width: number; height: number } | null;
}

interface VirtualCursorProps {
    visible: boolean;
    target: CursorTarget | null;
}

const VirtualCursor = ({ visible, target }: VirtualCursorProps) => {
    const [rippleKey, setRippleKey] = useState(0);

    useEffect(() => {
        if (target?.clicking) {
            setRippleKey((k) => k + 1);
        }
    }, [target?.clicking, target?.x, target?.y]);

    if (!visible || !target) return null;

    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 pointer-events-none overflow-hidden"
            style={{ zIndex: 9999 }}
        >
            {/* Spotlight ring around target element */}
            {target.rect && (
                <div
                    className="fixed rounded-xl border-2 border-indigo-400 transition-all duration-500 ease-out"
                    style={{
                        left: target.rect.left - 6,
                        top: target.rect.top - 6,
                        width: target.rect.width + 12,
                        height: target.rect.height + 12,
                        boxShadow: "0 0 0 4px rgba(99, 102, 241, 0.25), 0 0 28px rgba(99, 102, 241, 0.45)",
                    }}
                />
            )}

            {/* Gliding AI Pointer */}
            <div
                className="fixed top-0 left-0 transition-transform duration-500 ease-out"
                style={{
                    transform: `translate(${target.x}px, ${target.y}px)`,
                }}
            >
                {target.clicking && (
                    <span
                        key={rippleKey}
                        className="absolute -left-4 -top-4 w-10 h-10 rounded-full border-2 border-cyan-400 bg-indigo-500/25 animate-ping"
                    />
                )}
                <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="#4f46e5"
                    stroke="#ffffff"
                    strokeWidth="1.6"
                    className="drop-shadow-xl"
                >
                    <path d="M5 3l14 9-6.5 1.8L9 20.5 5 3z" />
                </svg>
                <div className="ml-5 -mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-[11px] font-semibold shadow-lg whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" />
                    {target.label || "AI"}
                </div>
            </div>
        </div>
    );
};

export default VirtualCursor;
