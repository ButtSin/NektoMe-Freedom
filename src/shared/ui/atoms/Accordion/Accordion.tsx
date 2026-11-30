import type { ReactElement, ReactNode } from 'react';

import IconCircleDashed from '../icons/IconCircleDashed';

import styles from './Accordion.module.scss';

interface AccordionProps {
  title: string;
  name?: string;
  open?: boolean;
  icon?: ReactElement;
  children: ReactNode;
}

const Accordion = ({
  title,
  name = '',
  open = false,
  icon = <IconCircleDashed />,
  children,
}: AccordionProps) => {
  return (
    <details className={`${styles.accordion}`} open={open} name={name}>
      <summary className={`${styles.accordion__summary}`}>
        <span className={`${styles['accordion__summary-icon']}`} aria-hidden='true'>
          {icon}
          <h3 className={`${styles['accordion__summary-title']}`}>
            <span>{title}</span>
          </h3>
        </span>
      </summary>
      <div className={`${styles.accordion__content}`}>{children}</div>
    </details>
  );
};

export { Accordion };
