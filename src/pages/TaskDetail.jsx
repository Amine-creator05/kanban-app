import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate, Link } from "react-router-dom";
import { fetchTaches, deleteTache, selectTacheById } from "../store/tasksSlice";
import { fetchUtilisateurs, selectUtilisateurById } from "../store/usersSlice";

const priorityConfig = {
    high: { label: "High", bg: "bg-red-500/20", text: "text-red-400", border: "border-red-500/30" },
    medium: { label: "Medium", bg: "bg-amber-500/20", text: "text-amber-400", border: "border-amber-500/30" },
    low: { label: "Low", bg: "bg-emerald-500/20", text: "text-emerald-400", border: "border-emerald-500/30" },
};

const statusConfig = {
    todo: { label: "To Do", bg: "bg-blue-500/20", text: "text-blue-400" },
    "in-progress": { label: "In Progress", bg: "bg-amber-500/20", text: "text-amber-400" },
    done: { label: "Done", bg: "bg-emerald-500/20", text: "text-emerald-400" },
};

export default function TaskDetail() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const tache = useSelector(selectTacheById(id));
    const assignedUser = useSelector(selectUtilisateurById(tache?.userId));

    useEffect(() => {
        dispatch(fetchTaches());
        dispatch(fetchUtilisateurs());
    }, [dispatch]);

    const handleDelete = () => {
        if (window.confirm("Êtes-vous sûr de vouloir supprimer cette tâche ?")) {
            dispatch(deleteTache(id)).then(() => navigate("/"));
        }
    };

    if (!tache) {
        return (
            <div className="max-w-2xl mx-auto px-4 py-16 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-slate-800 flex items-center justify-center">
                    <svg className="w-8 h-8 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h2 className="text-white text-lg font-semibold mb-2">Tâche introuvable</h2>
                <p className="text-slate-400 text-sm mb-6">Cette tâche n'existe pas ou a été supprimée.</p>
                <Link to="/" className="text-indigo-400 hover:text-indigo-300 text-sm font-medium">
                    ← Retour au tableau
                </Link>
            </div>
        );
    }

    const priority = priorityConfig[tache.priority] || priorityConfig.low;
    const status = statusConfig[tache.status] || statusConfig.todo;

    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            <Link
                to="/"
                className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-6 transition-colors"
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Retour au tableau
            </Link>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-slate-700/50">
                    <div className="flex items-center gap-3 mb-4">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${priority.bg} ${priority.text} ${priority.border}`}>
                            {priority.label}
                        </span>
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${status.bg} ${status.text}`}>
                            {status.label}
                        </span>
                    </div>
                    <h1 className="text-xl font-bold text-white">{tache.title}</h1>
                </div>

                <div className="p-6 space-y-6">
                    <div>
                        <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">
                            Description
                        </label>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            {tache.description || "Aucune description fournie."}
                        </p>
                    </div>

                    <div>
                        <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 block">
                            Assigné à
                        </label>
                        {assignedUser ? (
                            <div className="flex items-center gap-3">
                                <img
                                    src={assignedUser.avatar}
                                    alt={assignedUser.username}
                                    className="w-9 h-9 rounded-full"
                                />
                                <div>
                                    <p className="text-white text-sm font-medium">{assignedUser.username}</p>
                                </div>
                            </div>
                        ) : (
                            <p className="text-slate-500 text-sm italic">Non assigné</p>
                        )}
                    </div>
                </div>

                <div className="p-6 border-t border-slate-700/50 flex items-center gap-3">
                    <Link
                        to={`/task/${tache.id}/edit`}
                        className="flex items-center gap-2 bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-400 px-4 py-2.5 rounded-xl text-sm font-medium transition-all"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Modifier
                    </Link>
                    <button
                        onClick={handleDelete}
                        className="flex items-center gap-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Supprimer
                    </button>
                </div>
            </div>
        </div>
    );
}
