import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    fetchUtilisateurs,
    addUtilisateur,
    deleteUtilisateur,
    selectAllUtilisateurs,
    selectUtilisateursStatus,
} from "../store/usersSlice";
import { fetchTaches, updateTache, selectAllTaches } from "../store/tasksSlice";

export default function UsersPage() {
    const dispatch = useDispatch();
    const utilisateurs = useSelector(selectAllUtilisateurs);
    const status = useSelector(selectUtilisateursStatus);
    const taches = useSelector(selectAllTaches);

    const [formData, setFormData] = useState({ username: "" });
    const [showForm, setShowForm] = useState(false);
    const [deleteWarning, setDeleteWarning] = useState(null);

    useEffect(() => {
        dispatch(fetchUtilisateurs());
        dispatch(fetchTaches());
    }, [dispatch]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.username.trim()) return;

        const userData = {
            username: formData.username,
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.username)}`,
        };

        dispatch(addUtilisateur(userData)).then(() => {
            setFormData({ username: "" });
            setShowForm(false);
        });
    };

    const handleDeleteClick = (user) => {
        const assignedTasks = taches.filter((t) => String(t.userId) === String(user.id));
        if (assignedTasks.length > 0) {
            setDeleteWarning({ user, tasks: assignedTasks });
        } else {
            dispatch(deleteUtilisateur(user.id));
        }
    };

    const handleConfirmDelete = async () => {
        if (!deleteWarning) return;
        const { user, tasks } = deleteWarning;

        for (const task of tasks) {
            await dispatch(updateTache({ ...task, userId: null }));
        }
        await dispatch(deleteUtilisateur(user.id));
        setDeleteWarning(null);
    };

    const inputClasses =
        "w-full bg-slate-700/50 border border-slate-600/50 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all";

    if (status === "loading") {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
                    <p className="text-slate-400 text-sm">Chargement des utilisateurs...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-white">Gestion des Utilisateurs</h1>
                    <p className="text-slate-400 text-sm mt-1">
                        Ajoutez, consultez et supprimez les utilisateurs du projet
                    </p>
                </div>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 cursor-pointer"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={showForm ? "M6 18L18 6M6 6l12 12" : "M12 4v16m8-8H4"} />
                    </svg>
                    {showForm ? "Fermer" : "Nouvel Utilisateur"}
                </button>
            </div>

            {showForm && (
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 mb-6">
                    <h2 className="text-white font-semibold text-sm mb-4">
                        Ajouter un utilisateur
                    </h2>
                    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                        <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            required
                            placeholder="Nom d'utilisateur"
                            className={`${inputClasses} sm:flex-1`}
                        />
                        <button
                            type="submit"
                            className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-xl text-sm font-semibold transition-all whitespace-nowrap cursor-pointer"
                        >
                            Ajouter
                        </button>
                    </form>
                    <p className="text-slate-500 text-xs mt-2">
                        L'avatar sera généré automatiquement via UI Avatars
                    </p>
                </div>
            )}

            {deleteWarning && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 max-w-md w-full mx-4 shadow-2xl">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                                <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.834-1.964-.834-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-white font-semibold">Attention</h3>
                                <p className="text-slate-400 text-xs">Suppression d'utilisateur</p>
                            </div>
                        </div>
                        <p className="text-slate-300 text-sm mb-2">
                            <strong className="text-white">{deleteWarning.user.username}</strong> a{" "}
                            <strong className="text-amber-400">{deleteWarning.tasks.length}</strong> tâche(s) assignée(s) :
                        </p>
                        <ul className="mb-4 space-y-1">
                            {deleteWarning.tasks.map((t) => (
                                <li key={t.id} className="text-slate-400 text-xs flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                                    {t.title}
                                </li>
                            ))}
                        </ul>
                        <p className="text-slate-400 text-xs mb-5">
                            En supprimant cet utilisateur, ses tâches seront désassignées (userId = null).
                        </p>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={handleConfirmDelete}
                                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer"
                            >
                                Supprimer quand même
                            </button>
                            <button
                                onClick={() => setDeleteWarning(null)}
                                className="flex-1 bg-slate-700 hover:bg-slate-600 text-slate-300 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer"
                            >
                                Annuler
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {utilisateurs.length === 0 ? (
                <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-12 text-center">
                    <svg className="w-12 h-12 mx-auto mb-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <h2 className="text-white font-semibold mb-2">Aucun utilisateur</h2>
                    <p className="text-slate-400 text-sm">Ajoutez votre premier utilisateur pour commencer.</p>
                </div>
            ) : (
                <div className="grid gap-4">
                    {utilisateurs.map((user) => {
                        const userTaskCount = taches.filter((t) => String(t.userId) === String(user.id)).length;
                        return (
                            <div
                                key={user.id}
                                className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-5 flex items-center justify-between group hover:border-slate-600/50 transition-all"
                            >
                                <div className="flex items-center gap-4">
                                    <img
                                        src={user.avatar}
                                        alt={user.username}
                                        className="w-11 h-11 rounded-full shadow-lg"
                                    />
                                    <div>
                                        <h3 className="text-white font-semibold text-sm">{user.username}</h3>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-slate-500 text-xs">
                                        {userTaskCount} tâche{userTaskCount !== 1 ? "s" : ""}
                                    </span>
                                    <button
                                        onClick={() => handleDeleteClick(user)}
                                        className="opacity-0 group-hover:opacity-100 bg-red-500/10 hover:bg-red-500/20 text-red-400 p-2 rounded-lg transition-all cursor-pointer"
                                        title="Supprimer"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
