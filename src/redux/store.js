import { configureStore } from "@reduxjs/toolkit";
import  userReducer from "./userSlice"
import connectionsReducer from "./connectionsSlice";
import discoverReducer from "./discoverSlice";
import timelineReducer from "./timelineSlice";

const store = configureStore({
    reducer: {
        userReducer: userReducer,
        discover: discoverReducer,
        timeline: timelineReducer,
        connections: connectionsReducer,
        converstations : connectionsReducer
    }
})

export default store;