import React, { useState } from 'react';
import { NodeValidationError } from '../../types/workflow';
import './NodeErrorTooltip.css';

interface NodeErrorTooltipProps {
  errors: NodeValidationError[];
  nodeId: string;
}

/**
 * Hover tooltip that displays validation errors for a node
 * Shows error reason and severity
 */
export function NodeErrorTooltip({ errors, nodeId }: NodeErrorTooltipProps) {
  const [isVisible, setIsVisible] = useState(false);
  const errorCount = errors.length;
  
  if (errorCount === 0) return null;

  const getSeverityIcon = (severity: 'error' | 'warning'): string => {
    return severity === 'error' ? '❌' : '⚠️';
  };

  return (
    <div 
      className="error-tooltip-wrapper"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      <div className="error-badge" title={`${errorCount} validation error(s)`}>
        {errorCount}
      </div>
      
      {isVisible && (
        <div className="error-tooltip">
          <div className="error-tooltip-header">
            <span className="error-title">Validation Errors</span>
          </div>
          <div className="error-list">
            {errors.map((error, index) => (
              <div key={`${nodeId}-error-${index}`} className={`error-item ${error.severity}`}>
                <span className="error-severity-icon">
                  {getSeverityIcon(error.severity)}
                </span>
                <span className="error-message">{error.message}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
