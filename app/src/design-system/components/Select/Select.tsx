import React from 'react';
import { Icon } from '../../icons/Icon';
import styles from './Select.module.css';

export interface SelectProps {
  id?: string;
  label?: string;
  options: string[];
  value?: string;
  defaultValue?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  className?: string;
}

export function Select({
  id = 'ot-select',
  label,
  options = [],
  value,
  defaultValue,
  onChange,
  className = ''
}: SelectProps): React.ReactElement {
  const classes = [styles.field, className].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      {label ? (
        <label className={styles.fieldLabel} htmlFor={id}>
          {label}
        </label>
      ) : null}
      <div className={styles.selectWrap}>
        <select
          id={id}
          className={styles.select}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
        >
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <span className={styles.chevron} aria-hidden="true">
          <Icon name="chevron" strokeWidth={2} />
        </span>
      </div>
    </div>
  );
}

export default Select;
