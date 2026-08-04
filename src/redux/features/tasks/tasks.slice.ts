import { createSlice } from "@reduxjs/toolkit";
import type { TInitialState } from "./tasks.type";

// interface initialState {
//   title: string;
//   description: string;
//   priority: string;
//   status: string;
// }

// const initialState: initialState = {
//   title: "",
//   description: "",
//   priority: "medium",
//   status: "pending",
// };

const initialState: TInitialState = [];

const tasksSlice = createSlice({
  name: "tasks",
  initialState: initialState,
  reducers: {
    addTask: (state, action) => {
      state.push(action.payload);
    },
  },
});

export const { addTask } = tasksSlice.actions;

export default tasksSlice.reducer;
