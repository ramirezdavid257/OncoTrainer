import React from 'react';
import { Icon } from '../../icons/Icon';
import styles from './Button.module.css';

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'text' | 'destructive';
  block?: boolean;
  disabled?: boolean;
  icon?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  children?: React.ReactNode;
  className?: string;
}

export function Button({
  variant = 'primary',
  block = false,
  disabled = false,
  icon,
  type = 'button',
  onClick,
  children,
  className = ''
}: ButtonProps): React.ReactElement {
  const variantClass = styles[variant] || styles.primary;
  const classes = [
    styles.btn,
    variantClass,
    block ? styles.block : '',
    disabled ? styles.disabled : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={disabled ? undefined : onClick}
    >
      {icon ? <Icon name={icon} /> : null}
      {children}
    </button>
  );
}

export default Button;
