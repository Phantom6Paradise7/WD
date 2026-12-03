import { createSlice } from "@reduxjs/toolkit";

const shoppingSlice = createSlice({
  name: "shopping",
  initialState: { items: [] },
  reducers: {
    addItem: (state, action) => {
      state.items.push({
        id: Date.now(),
        name: action.payload.name,
        qty: action.payload.qty,
        bought: false,
      });
    },
    toggleBought: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) {
        item.bought = !item.bought;
      }
    },
  },
});

export const { addItem, toggleBought } = shoppingSlice.actions;
export default shoppingSlice.reducer;