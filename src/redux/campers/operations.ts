import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { api } from '../../api/axios';
import { buildParams } from '../../utils/buildParams';
import type { Camper, CampersResponse } from '../../types/camper';
import type { RootState } from '../store';

export const CAMPERS_PER_PAGE = 4;

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    return error.message;
  }
  return 'Something went wrong. Please try again.';
}

interface FetchCampersResult {
  items: Camper[];
  total: number;
  page: number;
}

/**
 * Fetches a page of campers using the current filters from the store.
 * page === 1 replaces the list (e.g. on a new search); page > 1 appends
 * (Load More). `total` reflects the filtered count returned by the API.
 */
export const fetchCampers = createAsyncThunk<
  FetchCampersResult,
  number,
  { state: RootState; rejectValue: string }
>('campers/fetchAll', async (page, thunkAPI) => {
  try {
    const { filters } = thunkAPI.getState();
    const { data } = await api.get<CampersResponse>('', {
      params: {
        page,
        limit: CAMPERS_PER_PAGE,
        ...buildParams(filters),
      },
    });
    return { items: data.items, total: data.total, page };
  } catch (error) {
    return thunkAPI.rejectWithValue(getErrorMessage(error));
  }
});

export const fetchCamperById = createAsyncThunk<
  Camper,
  string,
  { rejectValue: string }
>('campers/fetchById', async (id, thunkAPI) => {
  try {
    const { data } = await api.get<Camper>(`/${id}`);
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(getErrorMessage(error));
  }
});
