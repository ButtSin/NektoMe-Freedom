import type { ChangeEventHandler, ReactNode } from 'react';

import styles from './Radio.module.scss';

interface RadioProps {
  value: string;
  name: string;
  mainDescription: ReactNode;
  secondaryDescription?: ReactNode;
  checked: boolean;
  onChange: ChangeEventHandler<HTMLInputElement>;
}

const Radio = ({
  value,
  name,
  mainDescription,
  secondaryDescription,
  checked,
  onChange,
}: RadioProps) => {
  return (
    <label className={`${styles.radio}`}>
      <input
        className={`${styles.radio__control}`}
        type='radio'
        value={value}
        name={name}
        checked={checked}
        onChange={onChange}
      />
      <div className={`${styles.radio__descriptions}`}>
        <span className={`${styles['radio__main-description']}`}>{mainDescription}</span>
        {secondaryDescription ? (
          <span className={`${styles['radio__secondary-description']}`}>
            {secondaryDescription}
          </span>
        ) : null}
      </div>
    </label>
  );
};

export { Radio };
