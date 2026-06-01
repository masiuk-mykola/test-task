import type { RootState } from '@/redux/store';

export const selectFilters = (state: RootState) => state.filters;
