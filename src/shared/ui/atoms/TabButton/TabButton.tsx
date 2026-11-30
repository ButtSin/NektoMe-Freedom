import type { MouseEventHandler, ReactElement, Ref } from 'react';

import IconCircleDashed from '../icons/IconCircleDashed';

import styles from './TabButton.module.scss';

interface TabButtonProps {
  buttonId: string;
  tabId: string;
  selected: boolean;
  icon?: ReactElement;
  description?: string;
  tabIndex: number;
  onClick: MouseEventHandler<HTMLButtonElement>;
  ref: Ref<HTMLButtonElement>;
}

const TabButton = ({
  buttonId,
  tabId,
  selected,
  icon = <IconCircleDashed />,
  description = 'Кнопка табов',
  tabIndex,
  onClick,
  ref,
}: TabButtonProps) => {
  return (
    <button
      ref={ref}
      id={buttonId}
      className={`${styles.button} ${selected ? styles['is-active'] : ''} reset-button `}
      onClick={onClick}
      aria-selected={selected}
      aria-controls={tabId}
      tabIndex={tabIndex}
      role='tab'
    >
      <span className={`${styles.button__icon}`} aria-hidden='true'>
        {icon}
      </span>
      <p className={`${styles.button__description}`}>{description}</p>
    </button>
  );
};

export { TabButton };
