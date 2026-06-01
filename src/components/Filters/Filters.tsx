import { useState, type FormEvent } from 'react';
import type { Filters as FiltersType } from '@/types/camper';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { selectFilters } from '@/redux/filters/selectors';
import {
  setFilters,
  resetFilters,
  initialFilters
} from '@/redux/filters/slice';
import { resetCampers } from '@/redux/campers/slice';
import { fetchCampers } from '@/redux/campers/operations';
import styles from './Filters.module.css';

import MapIcon from '@/assets/icons/map.svg?react';

const FORM_OPTIONS = [
  { value: 'alcove', label: 'Alcove' },
  { value: 'panelTruck', label: 'Panel Van' },
  { value: 'fullyIntegrated', label: 'Integrated' },
  { value: 'semiIntegrated', label: 'Semi Integrated' }
];

const ENGINE_OPTIONS = [
  { value: 'diesel', label: 'Diesel' },
  { value: 'petrol', label: 'Petrol' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'electric', label: 'Electric' }
];

const TRANSMISSION_OPTIONS = [
  { value: 'automatic', label: 'Automatic' },
  { value: 'manual', label: 'Manual' }
];

interface RadioGroupProps {
  title: string;
  name: keyof FiltersType;
  options: { value: string; label: string }[];
  selected: string;
  onSelect: (name: keyof FiltersType, value: string) => void;
}

function RadioGroup({
  title,
  name,
  options,
  selected,
  onSelect
}: RadioGroupProps) {
  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>{title}</legend>
      <div className={styles.options}>
        {options.map(({ value, label }) => (
          <label key={value} className={styles.option}>
            <input
              type="radio"
              name={name}
              value={value}
              checked={selected === value}
              onChange={() => onSelect(name, value)}
              className={styles.radio}
            />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Filters() {
  const dispatch = useAppDispatch();
  const committed = useAppSelector(selectFilters);
  const [draft, setDraft] = useState<FiltersType>(committed);

  const handleSelect = (name: keyof FiltersType, value: string) =>
    setDraft((prev) => ({
      ...prev,
      [name]: prev[name] === value ? '' : value
    }));

  const applyAndFetch = (filters: FiltersType) => {
    dispatch(setFilters(filters));
    dispatch(resetCampers());
    dispatch(fetchCampers(1));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    applyAndFetch(draft);
  };

  const handleClear = () => {
    setDraft(initialFilters);
    dispatch(resetFilters());
    applyAndFetch(initialFilters);
  };

  return (
    <aside className={styles.sidebar}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.field}>
          <span className={styles.label}>Location</span>
          <span className={styles.inputWrap}>
            <MapIcon className={styles.pin} aria-hidden="true" />
            <input
              type="text"
              className={styles.input}
              placeholder="City"
              value={draft.location}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, location: e.target.value }))
              }
            />
          </span>
        </label>

        <h3 className={styles.filtersTitle}>Filters</h3>

        <RadioGroup
          title="Camper form"
          name="form"
          options={FORM_OPTIONS}
          selected={draft.form}
          onSelect={handleSelect}
        />
        <RadioGroup
          title="Engine"
          name="engine"
          options={ENGINE_OPTIONS}
          selected={draft.engine}
          onSelect={handleSelect}
        />
        <RadioGroup
          title="Transmission"
          name="transmission"
          options={TRANSMISSION_OPTIONS}
          selected={draft.transmission}
          onSelect={handleSelect}
        />

        <button type="submit" className={styles.search}>
          Search
        </button>
        <button type="button" className={styles.clear} onClick={handleClear}>
          <span aria-hidden="true">✕</span> Clear filters
        </button>
      </form>
    </aside>
  );
}
