import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Filters } from '../../types/camper';

const initialState: Filters = {
  location: '',
  form: '',
  engine: '',
  transmission: '',
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setFilters(state, action: PayloadAction<Partial<Filters>>) {
      return { ...state, ...action.payload };
    },
    resetFilters() {
      return initialState;
    },
  },
});

export const { setFilters, resetFilters } = filtersSlice.actions;
export const filtersReducer = filtersSlice.reducer;
export { initialState as initialFilters };
