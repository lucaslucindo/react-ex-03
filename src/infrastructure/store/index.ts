import { configureStore } from "@reduxjs/toolkit";
import favsReducer from "./features/favs";

export const store = configureStore({
    reducer: {
        favs: favsReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
