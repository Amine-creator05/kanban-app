import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosClient from "../api/axiosClient";

export const fetchTaches = createAsyncThunk("taches/fetchTaches", async () => {
    const response = await axiosClient.get("/tasks");
    return response.data;
});

export const addTache = createAsyncThunk("taches/addTache", async (tache) => {
    const response = await axiosClient.post("/tasks", tache);
    return response.data;
});

export const updateTache = createAsyncThunk(
    "taches/updateTache",
    async (tache) => {
        const response = await axiosClient.put(`/tasks/${tache.id}`, tache);
        return response.data;
    }
);

export const deleteTache = createAsyncThunk(
    "taches/deleteTache",
    async (id) => {
        await axiosClient.delete(`/tasks/${id}`);
        return id;
    }
);

const tasksSlice = createSlice({
    name: "taches",
    initialState: {
        taches: [],
        status: "idle",
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchTaches.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchTaches.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.taches = action.payload;
            })
            .addCase(fetchTaches.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message;
            })
            .addCase(addTache.fulfilled, (state, action) => {
                state.taches.push(action.payload);
            })
            .addCase(updateTache.fulfilled, (state, action) => {
                const index = state.taches.findIndex(
                    (t) => String(t.id) === String(action.payload.id)
                );
                if (index !== -1) {
                    state.taches[index] = action.payload;
                }
            })
            .addCase(deleteTache.fulfilled, (state, action) => {
                state.taches = state.taches.filter((t) => String(t.id) !== String(action.payload));
            });
    },
});

export const selectAllTaches = (state) => state.taches.taches;
export const selectTachesStatus = (state) => state.taches.status;
export const selectTachesError = (state) => state.taches.error;

export const selectTachesByStatut = (statut) => (state) =>
    state.taches.taches.filter((t) => t.status === statut);

export const selectTacheById = (id) => (state) =>
    state.taches.taches.find((t) => String(t.id) === String(id));

export default tasksSlice.reducer;
