import type { Filters } from '../types/camper';

/**
 * Converts the filters state into query params for GET /campers.
 * Only active (non-empty) filters are included so the request stays minimal.
 */
export function buildParams(filters: Filters): Record<string, string> {
  const params: Record<string, string> = {};

  const location = filters.location.trim();
  if (location) params.location = location;
  if (filters.form) params.form = filters.form;
  if (filters.engine) params.engine = filters.engine;
  if (filters.transmission) params.transmission = filters.transmission;

  return params;
}
