import { createSlice } from "@reduxjs/toolkit";

const conversationSlice = createSlice({
    name: "converstations",
    initialState: {
        list: null,
        loaded: false,
        lastFetchedAt: null,
    },
    reducers: {
        setConverstation: (state, action) => {
            state.list = action.payload || [];
            state.loaded = true;
            state.lastFetchedAt = Date.now();
        }
    }
})

export const { setConverstation } = conversationSlice.actions;
export default conversationSlice.reducer;


