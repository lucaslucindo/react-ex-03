import { createSlice } from "@reduxjs/toolkit";
import type { MovieSummary } from "../../../domain/entities/movie-summary";

interface FavsState {
    movies: MovieSummary[];
}

const initialState: FavsState = {
    movies: [],
};

export const favsSlice = createSlice({
    name: "favorite",
    initialState,
    reducers: {
        addMovie: (state, action) => {
            // Verifica se o filme já não está na lista
            const movieExists = state.movies.some((movie: MovieSummary) => movie.id === action.payload.id);
            if (!movieExists) {
                state.movies.push(action.payload);
            }
        },
        removeMovie: (state, action) => {
            state.movies = state.movies.filter(
                (movie: MovieSummary) => movie.id !== action.payload.id
            );
        },
        clearFavorites: (state) => {
            state.movies = [];
        },
    },
});

export const { addMovie, removeMovie, clearFavorites } = favsSlice.actions;
export default favsSlice.reducer;
