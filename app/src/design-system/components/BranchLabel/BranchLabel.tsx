import React from 'react';
import styles from './BranchLabel.module.css';

export interface BranchLabelProps {
  tone?: 'yes' | 'no';
  children?: React.ReactNode;
  className?: string;
}

export function BranchLabel({
  tone = 'yes',
  children,
  className = ''
}: BranchLabelProps): React.ReactElement {
  const toneClass = tone === 'yes' ? styles.branchYes : styles.branchNo;
  const classes = [styles.branch, toneClass, className].filter(Boolean).join(' ');

  return <span className={classes}>{children}</span>;
}

export default BranchLabel;
