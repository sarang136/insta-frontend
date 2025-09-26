import { createSlice } from "@reduxjs/toolkit";

const timelineSlice = createSlice({
    name: "timeline",
    initialState: {
        items: null,
        loaded: false,
        lastFetchedAt: null,
    },
    reducers: {
        setTimeline: (state, action) => {
            state.items = action.payload || null;
            state.loaded = true;
            state.lastFetchedAt = Date.now();
        },
        clearTimeline: (state) => {
            state.items = null;
            state.loaded = false;
            state.lastFetchedAt = null;
        }
    }
});

export const { setTimeline, clearTimeline } = timelineSlice.actions;
export default timelineSlice.reducer;


