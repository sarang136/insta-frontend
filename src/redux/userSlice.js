import { createSlice } from "@reduxjs/toolkit";


const userSlice = createSlice({
    name: "userSlice",
    initialState: null,
    reducers: {
        // ACTIONS
        getUser: (state, action) => {
            return action.payload     // add whatever the data is coming in redux
        },
        deleteUser : (state, action) => {
            return null;
        }

    }
})


export const {getUser, deleteUser}  = userSlice.actions
export default userSlice.reducer