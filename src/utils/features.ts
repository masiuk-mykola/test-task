import type { Camper } from '../types/camper';

/** Readable label for a camper body form value. */
export const FORM_LABELS: Record<string, string> = {
  alcove: 'Alcove',
  panelTruck: 'Panel truck',
  fullyIntegrated: 'Fully Integrated',
  semiIntegrated: 'Semi Integrated',
};

export function formatForm(form: string): string {
  return FORM_LABELS[form] ?? form;
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/** Boolean equipment keys shown as badges, in display order. */
const BOOLEAN_KEYS = [
  'AC',
  'bathroom',
  'kitchen',
  'TV',
  'radio',
  'refrigerator',
  'microwave',
  'gas',
  'water',
] as const;

const BOOLEAN_LABELS: Record<(typeof BOOLEAN_KEYS)[number], string> = {
  AC: 'AC',
  bathroom: 'Bathroom',
  kitchen: 'Kitchen',
  TV: 'TV',
  radio: 'Radio',
  refrigerator: 'Refrigerator',
  microwave: 'Microwave',
  gas: 'Gas',
  water: 'Water',
};

export interface FeatureBadge {
  key: string;
  label: string;
}

/**
 * Returns the active feature badges for a camper: transmission and engine
 * (from their values), every truthy boolean amenity, and the body form.
 */
export function getActiveFeatures(camper: Camper): FeatureBadge[] {
  const badges: FeatureBadge[] = [];

  if (camper.transmission) {
    badges.push({ key: 'transmission', label: capitalize(camper.transmission) });
  }
  if (camper.engine) {
    badges.push({ key: 'engine', label: capitalize(camper.engine) });
  }
  for (const key of BOOLEAN_KEYS) {
    if (camper[key]) {
      badges.push({ key, label: BOOLEAN_LABELS[key] });
    }
  }
  if (camper.form) {
    badges.push({ key: 'form', label: formatForm(camper.form) });
  }

  return badges;
}

/**
 * Compact badge set shown on catalog cards: the vehicle "type" attributes
 * (transmission, engine, body form) — matching the design.
 */
export function getSummaryFeatures(camper: Camper): FeatureBadge[] {
  const badges: FeatureBadge[] = [];
  if (camper.transmission) {
    badges.push({ key: 'transmission', label: capitalize(camper.transmission) });
  }
  if (camper.engine) {
    badges.push({ key: 'engine', label: capitalize(camper.engine) });
  }
  if (camper.form) {
    badges.push({ key: 'form', label: formatForm(camper.form) });
  }
  return badges;
}

/** Detail rows for the camper details page. */
export const DETAIL_KEYS = [
  'form',
  'length',
  'width',
  'height',
  'tank',
  'consumption',
] as const;

export const DETAIL_LABELS: Record<(typeof DETAIL_KEYS)[number], string> = {
  form: 'Form',
  length: 'Length',
  width: 'Width',
  height: 'Height',
  tank: 'Tank',
  consumption: 'Consumption',
};
