import { createSlice } from '@reduxjs/toolkit';
import type { Camper } from '../../types/camper';
import { fetchCampers, fetchCamperById } from './operations';

interface CampersState {
  items: Camper[];
  total: number;
  page: number;
  isLoading: boolean;
  error: string | null;
  current: Camper | null;
  isLoadingCurrent: boolean;
  currentError: string | null;
}

const initialState: CampersState = {
  items: [],
  total: 0,
  page: 1,
  isLoading: false,
  error: null,
  current: null,
  isLoadingCurrent: false,
  currentError: null,
};

const campersSlice = createSlice({
  name: 'campers',
  initialState,
  reducers: {
    // Clears the list before a new filtered search so stale results never show.
    resetCampers(state) {
      state.items = [];
      state.total = 0;
      state.page = 1;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCampers.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCampers.fulfilled, (state, action) => {
        const { items, total, page } = action.payload;
        state.isLoading = false;
        state.total = total;
        state.page = page;
        // page 1 = fresh search (replace); page > 1 = Load More (append)
        state.items = page === 1 ? items : [...state.items, ...items];
      })
      .addCase(fetchCampers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? 'Failed to load campers.';
      })
      .addCase(fetchCamperById.pending, (state) => {
        state.isLoadingCurrent = true;
        state.currentError = null;
        state.current = null;
      })
      .addCase(fetchCamperById.fulfilled, (state, action) => {
        state.isLoadingCurrent = false;
        state.current = action.payload;
      })
      .addCase(fetchCamperById.rejected, (state, action) => {
        state.isLoadingCurrent = false;
        state.currentError = action.payload ?? 'Failed to load camper.';
      });
  },
});

export const { resetCampers } = campersSlice.actions;
export const campersReducer = campersSlice.reducer;
