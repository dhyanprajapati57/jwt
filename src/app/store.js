import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../reducer/authSlice";
import countryReducer from "../reducer/countrySlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    country: countryReducer,
  },
});

export default store;
