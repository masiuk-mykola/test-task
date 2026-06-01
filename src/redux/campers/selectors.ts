import type { RootState } from '@/redux/store';

export const selectCampers = (state: RootState) => state.campers.items;
export const selectTotal = (state: RootState) => state.campers.total;
export const selectPage = (state: RootState) => state.campers.page;
export const selectIsLoading = (state: RootState) => state.campers.isLoading;
export const selectError = (state: RootState) => state.campers.error;

export const selectCurrentCamper = (state: RootState) => state.campers.current;
export const selectIsLoadingCurrent = (state: RootState) =>
  state.campers.isLoadingCurrent;
export const selectCurrentError = (state: RootState) =>
  state.campers.currentError;

/** True while more pages remain for the current filter set. */
export const selectHasMore = (state: RootState) =>
  state.campers.items.length < state.campers.total;
