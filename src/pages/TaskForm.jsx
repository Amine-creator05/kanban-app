import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams, Link } from "react-router-dom";
import { addTache, updateTache, selectTacheById, fetchTaches } from "../store/tasksSlice";
import { fetchUtilisateurs, selectAllUtilisateurs } from "../store/usersSlice";

export default function TaskForm() {
    const { id } = useParams();
    const isEditing = Boolean(id);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const existingTache = useSelector(selectTacheById(id));
    const utilisateurs = useSelector(selectAllUtilisateurs);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        priority: "medium",
        status: "todo",
        userId: "",
    });

    useEffect(() => {
        dispatch(fetchUtilisateurs());
        if (isEditing) {
            dispatch(fetchTaches());
        }
    }, [dispatch, isEditing]);

    useEffect(() => {
        if (isEditing && existingTache) {
            setFormData({
                title: existingTache.title,
                description: existingTache.description || "",
                priority: existingTache.priority,
                status: existingTache.status,
                userId: existingTache.userId || "",
            });
        }
    }, [isEditing, existingTache]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const tacheData = {
            ...formData,
            userId: formData.userId || null,
        };

        if (isEditing) {
            dispatch(updateTache({ ...tacheData, id })).then(() =>
                navigate(`/task/${id}`)
            );
        } else {
            dispatch(addTache(tacheData)).then(() => navigate("/"));
        }
    };

    const inputClasses =
        "w-full bg-slate-700/50 border border-slate-600/50 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all";
    const labelClasses =
        "text-slate-300 text-sm font-medium mb-2 block";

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
                    <h1 className="text-xl font-bold text-white">
                        {isEditing ? "Modifier la tâche" : "Nouvelle tâche"}
                    </h1>
                    <p className="text-slate-400 text-sm mt-1">
                        {isEditing
                            ? "Modifiez les informations de la tâche ci-dessous"
                            : "Remplissez les informations pour créer une nouvelle tâche"}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                    <div>
                        <label htmlFor="title" className={labelClasses}>
                            Titre <span className="text-red-400">*</span>
                        </label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            placeholder="Ex: Implémenter l'authentification"
                            className={inputClasses}
                        />
                    </div>

                    <div>
                        <label htmlFor="description" className={labelClasses}>
                            Description
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={4}
                            placeholder="Décrivez la tâche en détail..."
                            className={`${inputClasses} resize-none`}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="priority" className={labelClasses}>
                                Priorité
                            </label>
                            <select
                                id="priority"
                                name="priority"
                                value={formData.priority}
                                onChange={handleChange}
                                className={inputClasses}
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="status" className={labelClasses}>
                                Statut
                            </label>
                            <select
                                id="status"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className={inputClasses}
                            >
                                <option value="todo">To Do</option>
                                <option value="in-progress">In Progress</option>
                                <option value="done">Done</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="userId" className={labelClasses}>
                            Assigner à un utilisateur
                        </label>
                        <select
                            id="userId"
                            name="userId"
                            value={formData.userId}
                            onChange={handleChange}
                            className={inputClasses}
                        >
                            <option value="">Non assigné</option>
                            {utilisateurs.map((user) => (
                                <option key={user.id} value={user.id}>
                                    {user.username}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex items-center gap-3 pt-4">
                        <button
                            type="submit"
                            className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-indigo-500/25 cursor-pointer"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {isEditing ? "Enregistrer" : "Créer la tâche"}
                        </button>
                        <Link
                            to="/"
                            className="text-slate-400 hover:text-white px-4 py-2.5 text-sm font-medium transition-colors"
                        >
                            Annuler
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
