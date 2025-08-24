import { createSlice } from "@reduxjs/toolkit";
import initialStates from "../../data/data";

const coutersSlice = createSlice({
  name: "counters",
  initialState: initialStates,
  reducers: {
    increment: (state, action) => {
      const counterIndex = state.findIndex((c) => c.id === action.payload);

      state[counterIndex].value++;
    },
    decrement: (state, action) => {
      const counterIndex = state.findIndex((c) => c.id === action.payload);

      state[counterIndex].value--;
    },
  },
});

export default coutersSlice.reducer;
export const { increment, decrement } = coutersSlice.actions;
