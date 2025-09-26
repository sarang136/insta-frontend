import { createSlice } from "@reduxjs/toolkit";

const discoverSlice = createSlice({
    name: "discover",
    initialState: {
        items: null,
        loaded: false,
        lastFetchedAt: null,
    },
    reducers: {
        setDiscover: (state, action) => {
            state.items = action.payload || null;
            state.loaded = true;
            state.lastFetchedAt = Date.now();
        },
        clearDiscover: (state) => {
            state.items = null;
            state.loaded = false;
            state.lastFetchedAt = null;
        }
    }
});

export const { setDiscover, clearDiscover } = discoverSlice.actions;
export default discoverSlice.reducer;


