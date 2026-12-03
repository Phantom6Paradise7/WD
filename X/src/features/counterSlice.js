import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { count: 0, step: 1 },
  reducers: {
    increment: (state) => {
      state.count += state.step;
    },
    decrement: (state) => {
      state.count -= state.step;
    },
    reset: (state) => {
      state.count = 0;
    },
    setStep: (state, action) => {
      state.step = Number(action.payload) || 1;
    },
  },
});

export const { increment, decrement, reset, setStep } = counterSlice.actions;
export default counterSlice.reducer;