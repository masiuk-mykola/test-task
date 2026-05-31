import type { FeatureBadge } from '../../utils/features';
import styles from './FeatureBadges.module.css';

interface FeatureBadgesProps {
  features: FeatureBadge[];
  withIcons?: boolean;
}

/** Minimal inline icons for the "type" badges shown on catalog cards. */
const ICONS: Record<string, React.ReactNode> = {
  transmission: (
    <path d="M5 5v6m0 0v8m0-8h7a3 3 0 0 0 3-3V5m4 14v-6a3 3 0 0 0-3-3M5 5a1.5 1.5 0 1 0 0-.01M5 19a1.5 1.5 0 1 0 0 .01M19 19a1.5 1.5 0 1 0 0 .01" />
  ),
  engine: (
    <path d="M9 5h4m-2 0v3m-4 0h8l3 3v8H4v-8l3-3Zm0 6h6" />
  ),
  form: (
    <path d="M3 12h13l3 3v3h-2m-3 0H8m-3 0H3v-6m0 0 2-5h9l2 5M6 18a1.5 1.5 0 1 0 0 .01M14 18a1.5 1.5 0 1 0 0 .01" />
  ),
};

/** Renders a list of feature badges, optionally with leading icons. */
export default function FeatureBadges({ features, withIcons }: FeatureBadgesProps) {
  return (
    <ul className={styles.list}>
      {features.map(({ key, label }) => (
        <li key={key} className={styles.badge}>
          {withIcons && ICONS[key] && (
            <svg
              className={styles.icon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {ICONS[key]}
            </svg>
          )}
          {label}
        </li>
      ))}
    </ul>
  );
}
