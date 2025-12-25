import { NodeValidationError } from '../types/workflow';

export type ValidationError = {
  nodeId?: string;
  message: string;
};

export type ValidationResult = {
  isValid: boolean;
  errors: ValidationError[];
  nodeErrors: Record<string, NodeValidationError[]>;
  canRun: boolean;
  disabledReason?: string;
};

export interface WorkflowValidationConfig {
  requireInstructions: boolean;
  requireToolSchema: boolean;
  validateConnections: boolean;
}
