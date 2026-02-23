import TaskCard from "./TaskCard";

const columnConfig = {
    todo: {
        title: "To Do",
        icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
        ),
        gradient: "from-blue-500 to-cyan-500",
    },
    "in-progress": {
        title: "In Progress",
        icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        ),
        gradient: "from-amber-500 to-orange-500",
    },
    done: {
        title: "Done",
        icon: (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        gradient: "from-emerald-500 to-green-500",
    },
};

export default function Column({ statut, taches, onDropOnColumn }) {
    const config = columnConfig[statut];

    return (
        <div
            data-status={statut}
            className="flex flex-col bg-slate-800/80 border border-slate-700/50 rounded-2xl min-h-[500px]"
            style={{ position: "relative" }}
        >
            <div className="p-4 border-b border-slate-700/50 rounded-t-2xl" data-status={statut}>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${config.gradient} flex items-center justify-center text-white`}>
                            {config.icon}
                        </div>
                        <h2 className="text-white font-semibold text-sm">{config.title}</h2>
                    </div>
                    <span className="bg-slate-700/80 text-slate-300 text-xs font-bold px-2.5 py-1 rounded-full">
                        {taches.length}
                    </span>
                </div>
            </div>

            <div className="p-3 flex flex-col gap-3 flex-1" data-status={statut}>
                {taches.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-slate-500" data-status={statut}>
                        <svg className="w-10 h-10 mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                        </svg>
                        <p className="text-sm">Déposez une tâche ici</p>
                    </div>
                ) : (
                    taches.map((tache) => (
                        <TaskCard
                            key={tache.id}
                            tache={tache}
                            onDropOnColumn={onDropOnColumn}
                        />
                    ))
                )}
            </div>
        </div>
    );
}
