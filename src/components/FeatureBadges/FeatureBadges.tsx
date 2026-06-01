import type { FeatureBadge } from '@/utils/features';
import styles from './FeatureBadges.module.css';
import TransmissionIcon from '@/assets/icons/transmission.svg?react';
import EngineIcon from '@/assets/icons/engine.svg?react';
import FormIcon from '@/assets/icons/form.svg?react';

interface FeatureBadgesProps {
  features: FeatureBadge[];
  withIcons?: boolean;
}

const ICONS: Record<string, React.ReactNode> = {
  transmission: <TransmissionIcon />,
  engine: <EngineIcon />,
  form: <FormIcon />
};

export default function FeatureBadges({
  features,
  withIcons
}: FeatureBadgesProps) {
  console.log('features', features);
  return (
    <ul className={styles.list}>
      {features.map(({ key, label }) => (
        <li key={key} className={styles.badge}>
          {withIcons && ICONS[key]}
          {label}
        </li>
      ))}
    </ul>
  );
}
