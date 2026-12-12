import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    Data: [
        {
            id: 1,
            job: "Frontend"
        },
        {
            id: 2,
            job: "Backend"
        },
        {
            id: 3,
            job: "Fullstack"
        }
    ]
}

export const Redux = createSlice({
    name: 'data',
    initialState,
    reducers: {
        deleteR: (state, {payload}) => {
            state.Data = state.Data.filter((user: any) => user.id != payload)
        },

        addR: (state, {payload}) => {
            state.Data = [ ...state.Data, payload ]
        },

        editR: (state, {payload}) => {
            state.Data = state.Data.map((user: any) => user.id == payload.id ? {...user, ...payload} : user)
        }
    }
})

export const { deleteR, addR, editR } = Redux.actions