import { useSelector } from "react-redux";
import { selectAllUtilisateurs } from "../store/usersSlice";
import { useRef, useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";

const priorityConfig = {
    high: {
        label: "High",
        bg: "bg-red-500/20",
        text: "text-red-400",
        border: "border-red-500/30",
    },
    medium: {
        label: "Medium",
        bg: "bg-amber-500/20",
        text: "text-amber-400",
        border: "border-amber-500/30",
    },
    low: {
        label: "Low",
        bg: "bg-emerald-500/20",
        text: "text-emerald-400",
        border: "border-emerald-500/30",
    },
};

function CardContent({ tache, priority, assignedUser }) {
    return (
        <>
            <div className="flex items-center justify-between mb-3">
                <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${priority.bg} ${priority.text} ${priority.border}`}
                >
                    {priority.label}
                </span>
                <svg
                    className="w-4 h-4 text-slate-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                    />
                </svg>
            </div>
            <h3 className="text-white font-semibold text-sm mb-2 leading-snug">
                {tache.title}
            </h3>
            {tache.description && (
                <p className="text-slate-400 text-xs leading-relaxed mb-3 line-clamp-2">
                    {tache.description}
                </p>
            )}
            <div className="flex items-center justify-between pt-3 border-t border-slate-600/30">
                {assignedUser ? (
                    <div className="flex items-center gap-2">
                        <img
                            src={assignedUser.avatar}
                            alt={assignedUser.username}
                            className="w-6 h-6 rounded-full"
                        />
                        <span className="text-slate-400 text-xs">{assignedUser.username}</span>
                    </div>
                ) : (
                    <span className="text-slate-500 text-xs italic">Non assigné</span>
                )}
            </div>
        </>
    );
}

export default function TaskCard({ tache, onDropOnColumn }) {
    const utilisateurs = useSelector(selectAllUtilisateurs);
    const navigate = useNavigate();
    const placeholderRef = useRef(null);
    const hasDragged = useRef(false);
    const startPos = useRef({ x: 0, y: 0 });
    const [dragging, setDragging] = useState(false);
    const [dragPos, setDragPos] = useState({ x: 0, y: 0 });
    const [cardRect, setCardRect] = useState(null);
    const priority = priorityConfig[tache.priority] || priorityConfig.low;

    const assignedUser = utilisateurs.find((u) => String(u.id) === String(tache.userId));

    const handleMouseDown = useCallback((e) => {
        if (e.button !== 0) return;
        e.preventDefault();

        const rect = e.currentTarget.getBoundingClientRect();
        setCardRect({ width: rect.width, height: rect.height });
        startPos.current = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        };
        hasDragged.current = false;

        const handleMouseMove = (moveEvent) => {
            if (!hasDragged.current) {
                const dx = Math.abs(moveEvent.clientX - (rect.left + startPos.current.x));
                const dy = Math.abs(moveEvent.clientY - (rect.top + startPos.current.y));
                if (dx > 5 || dy > 5) {
                    hasDragged.current = true;
                    setDragging(true);
                }
            }
            if (hasDragged.current) {
                setDragPos({
                    x: moveEvent.clientX - startPos.current.x,
                    y: moveEvent.clientY - startPos.current.y,
                });
            }
        };

        const handleMouseUp = (upEvent) => {
            document.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mouseup", handleMouseUp);

            if (hasDragged.current) {
                const dropElements = document.elementsFromPoint(upEvent.clientX, upEvent.clientY);
                const columnEl = dropElements.find((el) => el.dataset && el.dataset.status);
                if (columnEl && columnEl.dataset.status !== tache.status) {
                    onDropOnColumn(tache, columnEl.dataset.status);
                }
            } else {
                navigate(`/task/${tache.id}`);
            }

            setDragging(false);
            setDragPos({ x: 0, y: 0 });
            setCardRect(null);
        };

        document.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseup", handleMouseUp);
    }, [navigate, onDropOnColumn, tache]);

    const ghost = dragging && cardRect
        ? createPortal(
            <div
                className="bg-slate-700 border border-indigo-500/50 rounded-xl p-4 shadow-2xl shadow-indigo-500/20 pointer-events-none select-none"
                style={{
                    position: "fixed",
                    left: dragPos.x,
                    top: dragPos.y,
                    width: cardRect.width,
                    zIndex: 99999,
                    opacity: 0.95,
                    transform: "rotate(3deg)",
                }}
            >
                <CardContent tache={tache} priority={priority} assignedUser={assignedUser} />
            </div>,
            document.body
        )
        : null;

    return (
        <>
            <div
                ref={placeholderRef}
                onMouseDown={handleMouseDown}
                className={`bg-slate-700/50 border border-slate-600/50 rounded-xl p-4 cursor-grab active:cursor-grabbing hover:bg-slate-700/80 hover:border-slate-500/50 transition-colors duration-200 group select-none ${dragging ? "opacity-30 border-dashed border-indigo-500/40" : ""
                    }`}
            >
                <CardContent tache={tache} priority={priority} assignedUser={assignedUser} />
            </div>
            {ghost}
        </>
    );
}
