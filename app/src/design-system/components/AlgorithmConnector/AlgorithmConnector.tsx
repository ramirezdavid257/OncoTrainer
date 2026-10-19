import React from 'react';
import { Icon } from '../../icons/Icon';
import styles from './AlgorithmConnector.module.css';

export interface AlgorithmConnectorProps {
  length?: number;
  className?: string;
}

export function AlgorithmConnector({
  length,
  className = ''
}: AlgorithmConnectorProps): React.ReactElement {
  const classes = [styles.conn, className].filter(Boolean).join(' ');

  return (
    <div className={classes} aria-hidden="true">
      <div
        className={styles.line}
        style={length ? { height: `${length}px` } : undefined}
      />
      <Icon name="arrowDown" />
    </div>
  );
}

export default AlgorithmConnector;
