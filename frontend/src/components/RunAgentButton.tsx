import React from 'react';
import { ValidationResult } from '../validation/validationTypes';
import './RunAgentButton.css';

interface RunAgentButtonProps {
  onClick: () => void;
  isLoading?: boolean;
  validationResult: ValidationResult;
}

/**
 * Run Agent button with disabled state based on validation
 * Shows disabled reason on hover when validation fails
 */
export function RunAgentButton({ 
  onClick, 
  isLoading = false, 
  validationResult 
}: RunAgentButtonProps) {
  const isDisabled = !validationResult.canRun || isLoading;

  return (
    <div className="run-agent-button-wrapper">
      <button
        className={`run-agent-button ${isDisabled ? 'disabled' : ''} ${isLoading ? 'loading' : ''}`}
        onClick={onClick}
        disabled={isDisabled}
        title={isDisabled ? validationResult.disabledReason : 'Run the workflow'}
      >
        <span className="button-text">
          {isLoading ? 'Running...' : 'Run Agent'}
        </span>
        {isLoading && <span className="spinner" />}
      </button>
      
      {isDisabled && validationResult.disabledReason && (
        <div className="disabled-reason" title={validationResult.disabledReason}>
          <span className="icon">ℹ️</span>
          <span className="reason">{validationResult.disabledReason}</span>
        </div>
      )}
    </div>
  );
}
