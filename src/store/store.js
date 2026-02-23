import { configureStore } from "@reduxjs/toolkit";
import tasksReducer from "./tasksSlice";
import usersReducer from "./usersSlice";

const store = configureStore({
    reducer: {
        taches: tasksReducer,
        utilisateurs: usersReducer,
    },
});

export default store;
