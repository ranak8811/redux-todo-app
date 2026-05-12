import { createSlice } from "@reduxjs/toolkit";

interface initialState {
  name: string;
  description: string;
  priority: string;
  status: string;
}

const initialState: initialState = {
  name: "",
  description: "",
  priority: "medium",
  status: "pending",
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState: initialState,
  reducers: {},
});

export default tasksSlice.reducer;
