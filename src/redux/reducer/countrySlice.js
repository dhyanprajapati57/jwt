import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../service/axiosInstance";
//createAsyncThunk is provided by Redux Toolkit.
export const fetchCountries = createAsyncThunk(
  "country/fetchCountries",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/country/list");
      return res.data.data || res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

export const addCountry = createAsyncThunk(
  "country/addCountry",
  async (data, { rejectWithValue }) => {
    try {
      const res = await api.post("/country/add", data);
      return res.data.data || res.data;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

export const updateCountry = createAsyncThunk(
  "country/updateCountry",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await api.patch(`/country/update/${id}`, data);
      return res.data.data || { _id: id, ...data };
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

export const deleteCountry = createAsyncThunk(
  "country/deleteCountry",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/country/delete/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

const countrySlice = createSlice({
  name: "country",
  initialState: {
    countries: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      .addCase(fetchCountries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCountries.fulfilled, (state, action) => {
        state.loading = false;
        state.countries = action.payload;
      })
      .addCase(fetchCountries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(addCountry.pending, (state) => {
        state.loading = true;
      })
      .addCase(addCountry.fulfilled, (state, action) => {
        state.loading = false;
        state.countries.push(action.payload);
      })
      .addCase(addCountry.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(updateCountry.fulfilled, (state, action) => {
        const index = state.countries.findIndex(
          (c) => c._id === action.payload._id
        );
        if (index !== -1) {
          state.countries[index] = action.payload;
        }
      })

      .addCase(deleteCountry.fulfilled, (state, action) => {
        state.countries = state.countries.filter(
          (c) => c._id !== action.payload
        );
      });
  },
});

export default countrySlice.reducer;



