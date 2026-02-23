import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTaches, updateTache, selectAllTaches, selectTachesStatus } from "../store/tasksSlice";
import { fetchUtilisateurs, selectAllUtilisateurs } from "../store/usersSlice";
import Column from "../components/Column";
import { Link } from "react-router-dom";

const statuses = ["todo", "in-progress", "done"];
const priorityOrder = { high: 0, medium: 1, low: 2 };

export default function Board() {
    const dispatch = useDispatch();
    const tachesStatus = useSelector(selectTachesStatus);
    const allTaches = useSelector(selectAllTaches);
    const utilisateurs = useSelector(selectAllUtilisateurs);
    const [dragMessage, setDragMessage] = useState(null);

    const [filterUserId, setFilterUserId] = useState("");
    const [sortByPriority, setSortByPriority] = useState(false);

    useEffect(() => {
        dispatch(fetchTaches());
        dispatch(fetchUtilisateurs());
    }, [dispatch]);

    const getFilteredTasks = (status) => {
        let tasks = allTaches.filter((t) => t.status === status);

        if (filterUserId) {
            tasks = tasks.filter(
                (t) => String(t.userId) === String(filterUserId)
            );
        }

        if (sortByPriority) {
            tasks = [...tasks].sort(
                (a, b) => (priorityOrder[a.priority] ?? 3) - (priorityOrder[b.priority] ?? 3)
            );
        }

        return tasks;
    };

    const handleDropOnColumn = (tache, newStatus) => {
        if (newStatus === tache.status) return;

        dispatch(
            updateTache({
                ...tache,
                status: newStatus,
            })
        );

        const statusLabels = { todo: "To Do", "in-progress": "In Progress", done: "Done" };
        setDragMessage(
            `"${tache.title}" déplacée vers ${statusLabels[newStatus]}`
        );
        setTimeout(() => setDragMessage(null), 3000);
    };

    if (tachesStatus === "loading") {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
                    <p className="text-slate-400 text-sm">Chargement des tâches...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-white">Tableau Kanban</h1>
                    <p className="text-slate-400 text-sm mt-1">
                        Glissez-déposez les cartes pour changer le statut des tâches
                    </p>
                </div>
                <Link
                    to="/tasks/new"
                    className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Nouvelle Tâche
                </Link>
            </div>

            <div className="flex flex-wrap items-center gap-3 mb-6 bg-slate-800/50 border border-slate-700/50 rounded-xl p-3">
                <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Filtres :</span>
                <select
                    value={filterUserId}
                    onChange={(e) => setFilterUserId(e.target.value)}
                    className="bg-slate-700/50 border border-slate-600/50 rounded-lg px-3 py-1.5 text-white text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                >
                    <option value="">Tous les utilisateurs</option>
                    {utilisateurs.map((u) => (
                        <option key={u.id} value={u.id}>
                            {u.username}
                        </option>
                    ))}
                </select>
                <button
                    onClick={() => setSortByPriority(!sortByPriority)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${sortByPriority
                        ? "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30"
                        : "bg-slate-700/50 text-slate-400 border border-slate-600/50 hover:text-white"
                        }`}
                >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                    </svg>
                    Trier par priorité
                </button>
            </div>

            {dragMessage && (
                <div className="mb-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {dragMessage}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {statuses.map((statut) => (
                    <Column
                        key={statut}
                        statut={statut}
                        taches={getFilteredTasks(statut)}
                        onDropOnColumn={handleDropOnColumn}
                    />
                ))}
            </div>
        </div>
    );
}
