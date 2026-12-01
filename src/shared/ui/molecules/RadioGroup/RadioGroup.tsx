import type { ReactNode } from 'react';
import { useId } from 'react';

import { Radio } from '../../atoms/Radio';

import styles from './RadioGroup.module.scss';

interface RadioItem {
  secondaryDescription?: ReactNode;
  mainDescription: ReactNode;
  value: string;
}

interface RadioGroupProps {
  mainDescription: ReactNode;
  radios: RadioItem[];
  name: string;
  selected: string;
  secondaryDescription?: ReactNode;
  onChange: (value: string) => void;
}

function RadioGroup({
  mainDescription,
  radios,
  name,
  selected,
  secondaryDescription,
  onChange,
}: RadioGroupProps) {
  const ariaDescriptionId = useId();

  return (
    <fieldset
      className={`${styles['radio-group']}`}
      aria-describedby={secondaryDescription ? ariaDescriptionId : undefined}
    >
      <legend className={`${styles['radio-group__main-description']}`}>{mainDescription}</legend>
      {secondaryDescription && (
        <p id={ariaDescriptionId} className={`${styles['radio-group__secondary-description']}`}>
          {secondaryDescription}
        </p>
      )}
      <div
        className={`${styles['radio-group__radios']}`}
        style={{ '--gridColumns': radios.length }}
      >
        {radios.map((radio) => (
          <Radio
            key={radio.value}
            value={radio.value}
            checked={radio.value === selected}
            name={name}
            mainDescription={radio.mainDescription}
            secondaryDescription={radio.secondaryDescription}
            onChange={() => onChange(radio.value)}
          />
        ))}
      </div>
    </fieldset>
  );
}

export { RadioGroup };

export type { RadioItem };
