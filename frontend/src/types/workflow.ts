/**
 * Workflow type definitions for the agent builder
 */

export interface WorkflowNode {
  id: string;
  type: 'input' | 'orchestrator' | 'agent' | 'tool';
  name: string;
  instructions?: string;
  schema?: Record<string, unknown>;
  tools?: string[];
  connections?: string[];
}

export interface Workflow {
  id: string;
  name: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  createdAt: Date;
  updatedAt: Date;
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
}

export enum NodeValidationErrorType {
  MISSING_INSTRUCTIONS = 'MISSING_INSTRUCTIONS',
  TOOL_WITHOUT_EXECUTE = 'TOOL_WITHOUT_EXECUTE',
  INVALID_SCHEMA = 'INVALID_SCHEMA',
  MISSING_CONNECTION = 'MISSING_CONNECTION',
  INVALID_TOOL_REFERENCE = 'INVALID_TOOL_REFERENCE',
}

export interface NodeValidationError {
  nodeId: string;
  type: NodeValidationErrorType;
  message: string;
  severity: 'error' | 'warning';
}

export interface ToolDefinition {
  id: string;
  name: string;
  description: string;
  schema: Record<string, unknown>;
  executeCode?: string;
  enabled: boolean;
}
