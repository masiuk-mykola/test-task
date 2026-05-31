import { configureStore } from '@reduxjs/toolkit';
import { campersReducer } from './campers/slice';
import { filtersReducer } from './filters/slice';
import { favoritesReducer, FAVORITES_STORAGE_KEY } from './favorites/slice';

export const store = configureStore({
  reducer: {
    campers: campersReducer,
    filters: filtersReducer,
    favorites: favoritesReducer,
  },
});

// Persist the favorites list to localStorage so it survives page reloads.
store.subscribe(() => {
  try {
    const { ids } = store.getState().favorites;
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage errors (e.g. private mode quota).
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
