import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "../features/themeSlice";
import counterReducer from "../features/counterSlice";
import shoppingReducer from "../features/shoppingSlice";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    counter: counterReducer,
    shopping: shoppingReducer,
  },
});