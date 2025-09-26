import { createSlice } from "@reduxjs/toolkit";

const connectionsSlice = createSlice({
    name: "connections",
    initialState: {
        list: null,
        loaded: false,
        lastFetchedAt: null,
    },
    reducers: {
        setConnections: (state, action) => {
            state.list = action.payload || [];
            state.loaded = true;
            state.lastFetchedAt = Date.now();
        },
        clearConnections: (state) => {
            state.list = null;
            state.loaded = false;
            state.lastFetchedAt = null;
        }
    }
})

export const { setConnections, clearConnections } = connectionsSlice.actions;
export default connectionsSlice.reducer;


