import React from 'react';
import styles from './Skeleton.module.css';

export interface SkeletonProps {
  variant?: 'text' | 'card' | 'circle' | 'button';
  width?: string | number;
  height?: string | number;
  animate?: boolean;
  className?: string;
}

export function Skeleton({
  variant = 'text',
  width,
  height,
  animate = true,
  className = ''
}: SkeletonProps): React.ReactElement {
  const variantClass = styles[variant] || styles.text;
  const classes = [styles.skeleton, variantClass, animate ? styles.pulse : '', className]
    .filter(Boolean)
    .join(' ');

  const style: React.CSSProperties = {};
  if (width) style.width = typeof width === 'number' ? `${width}px` : width;
  if (height) style.height = typeof height === 'number' ? `${height}px` : height;

  return <div className={classes} style={style} aria-hidden="true" />;
}

export default Skeleton;
