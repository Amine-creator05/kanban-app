import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosClient from "../api/axiosClient";

export const fetchUtilisateurs = createAsyncThunk(
    "utilisateurs/fetchUtilisateurs",
    async () => {
        const response = await axiosClient.get("/users");
        return response.data;
    }
);

export const addUtilisateur = createAsyncThunk(
    "utilisateurs/addUtilisateur",
    async (utilisateur) => {
        const response = await axiosClient.post("/users", utilisateur);
        return response.data;
    }
);

export const deleteUtilisateur = createAsyncThunk(
    "utilisateurs/deleteUtilisateur",
    async (id) => {
        await axiosClient.delete(`/users/${id}`);
        return id;
    }
);

const usersSlice = createSlice({
    name: "utilisateurs",
    initialState: {
        utilisateurs: [],
        status: "idle",
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchUtilisateurs.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchUtilisateurs.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.utilisateurs = action.payload;
            })
            .addCase(fetchUtilisateurs.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message;
            })
            .addCase(addUtilisateur.fulfilled, (state, action) => {
                state.utilisateurs.push(action.payload);
            })
            .addCase(deleteUtilisateur.fulfilled, (state, action) => {
                state.utilisateurs = state.utilisateurs.filter(
                    (u) => String(u.id) !== String(action.payload)
                );
            });
    },
});

export const selectAllUtilisateurs = (state) =>
    state.utilisateurs.utilisateurs;
export const selectUtilisateursStatus = (state) => state.utilisateurs.status;

export const selectUtilisateurById = (id) => (state) =>
    state.utilisateurs.utilisateurs.find((u) => String(u.id) === String(id));

export default usersSlice.reducer;
