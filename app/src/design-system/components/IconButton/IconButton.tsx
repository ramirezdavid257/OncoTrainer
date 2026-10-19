import React from 'react';
import { Icon } from '../../icons/Icon';
import styles from './IconButton.module.css';

export interface IconButtonProps {
  icon: string;
  label: string;
  onClick?: () => void;
  children?: React.ReactNode;
  className?: string;
}

export function IconButton({
  icon,
  label,
  onClick,
  children,
  className = ''
}: IconButtonProps): React.ReactElement {
  const classes = [styles.iconbtn, className].filter(Boolean).join(' ');

  return (
    <button
      type="button"
      className={classes}
      aria-label={children ? undefined : label}
      title={label}
      onClick={onClick}
    >
      <span className={styles.iconWrap}>
        <Icon name={icon} />
      </span>
      {children ? <span>{children}</span> : null}
    </button>
  );
}

export default IconButton;
