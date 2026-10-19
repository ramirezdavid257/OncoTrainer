import React from 'react';
import { Icon } from '../../icons/Icon';
import styles from './SearchField.module.css';

export interface SearchFieldProps {
  id?: string;
  label?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

export function SearchField({
  id = 'ot-search',
  label,
  placeholder,
  value,
  defaultValue,
  onChange,
  className = ''
}: SearchFieldProps): React.ReactElement {
  const classes = [styles.field, className].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      {label ? (
        <label className={styles.fieldLabel} htmlFor={id}>
          {label}
        </label>
      ) : null}
      <div className={styles.search}>
        <span className={styles.searchIcon} aria-hidden="true">
          <Icon name="search" strokeWidth={2} />
        </span>
        <input
          id={id}
          type="search"
          className={styles.input}
          placeholder={placeholder}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
        />
      </div>
    </div>
  );
}

export default SearchField;
