import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({

    name: "todo",

    initialState: {
        arr: [
            "i want to learn React",
            "i want to learn Redux",
            "i want to learn Redux Toolkit"
        ]
    },

    reducers: {

        addTask: (state, action) => {
            state.arr.push(action.payload);
        },

        deleteTask: (state, action) => {
            state.arr.splice(action.payload, 1);
        },

        updateTask: (state, action) => {

            state.arr[action.payload.index] = action.payload.value;

        }

    }

});

export const { addTask, deleteTask, updateTask } = todoSlice.actions;

export default todoSlice.reducer;