import { Workflow, WorkflowNode, NodeValidationErrorType, NodeValidationError } from '../types/workflow';
import { ValidationResult } from './validationTypes';

/**
 * Comprehensive workflow validation with UX guardrails
 * Checks for completeness and validity before allowing execution
 */

const NODE_ERROR_MESSAGES: Record<NodeValidationErrorType, string> = {
  [NodeValidationErrorType.MISSING_INSTRUCTIONS]: 'Node requires instructions to execute',
  [NodeValidationErrorType.TOOL_WITHOUT_EXECUTE]: 'Tool must have execute code defined',
  [NodeValidationErrorType.INVALID_SCHEMA]: 'Tool schema is invalid or incomplete',
  [NodeValidationErrorType.MISSING_CONNECTION]: 'Node is disconnected from the workflow',
  [NodeValidationErrorType.INVALID_TOOL_REFERENCE]: 'Referenced tool does not exist',
};

/**
 * Validate a single node for completeness
 */
export const validateNode = (node: WorkflowNode, workflow: Workflow): NodeValidationError[] => {
  const errors: NodeValidationError[] = [];

  // Check for missing instructions on agents and orchestrators
  if ((node.type === 'agent' || node.type === 'orchestrator') && !node.instructions?.trim()) {
    errors.push({
      nodeId: node.id,
      type: NodeValidationErrorType.MISSING_INSTRUCTIONS,
      message: NODE_ERROR_MESSAGES[NodeValidationErrorType.MISSING_INSTRUCTIONS],
      severity: 'error',
    });
  }

  // Validate tool nodes
  if (node.type === 'tool') {
    // Check for execute code
    if (!node.schema?.executeCode || typeof node.schema.executeCode !== 'string' || !node.schema.executeCode.trim()) {
      errors.push({
        nodeId: node.id,
        type: NodeValidationErrorType.TOOL_WITHOUT_EXECUTE,
        message: NODE_ERROR_MESSAGES[NodeValidationErrorType.TOOL_WITHOUT_EXECUTE],
        severity: 'error',
      });
    }

    // Check for valid schema
    if (!node.schema || Object.keys(node.schema).length === 0) {
      errors.push({
        nodeId: node.id,
        type: NodeValidationErrorType.INVALID_SCHEMA,
        message: NODE_ERROR_MESSAGES[NodeValidationErrorType.INVALID_SCHEMA],
        severity: 'error',
      });
    }
  }

  // Check for valid connections (except input nodes)
  if (node.type !== 'input') {
    const hasIncomingEdge = workflow.edges.some(edge => edge.target === node.id);
    if (!hasIncomingEdge) {
      errors.push({
        nodeId: node.id,
        type: NodeValidationErrorType.MISSING_CONNECTION,
        message: NODE_ERROR_MESSAGES[NodeValidationErrorType.MISSING_CONNECTION],
        severity: 'error',
      });
    }
  }

  // Validate tool references if agent has tools assigned
  if (node.type === 'agent' && node.tools && node.tools.length > 0) {
    node.tools.forEach(toolId => {
      const toolExists = workflow.nodes.some(n => n.id === toolId && n.type === 'tool');
      if (!toolExists) {
        errors.push({
          nodeId: node.id,
          type: NodeValidationErrorType.INVALID_TOOL_REFERENCE,
          message: `Referenced tool "${toolId}" does not exist`,
          severity: 'error',
        });
      }
    });
  }

  return errors;
};

/**
 * Validate entire workflow
 */
export function validateWorkflow(workflow: Workflow): ValidationResult {
  const nodeErrors: Record<string, NodeValidationError[]> = {};
  const allErrors: NodeValidationError[] = [];

  // Validate each node
  workflow.nodes.forEach(node => {
    const errors = validateNode(node, workflow);
    if (errors.length > 0) {
      nodeErrors[node.id] = errors;
      allErrors.push(...errors);
    }
  });

  // Check graph structure
  const graphErrors = validateGraphStructure(workflow);
  if (graphErrors.length > 0) {
    allErrors.push(...graphErrors);
  }

  // Determine if workflow can run
  const criticalErrors = allErrors.filter(e => e.severity === 'error');
  const canRun = criticalErrors.length === 0 && hasValidGraphStructure(workflow);

  // Build disabled reason if workflow can't run
  let disabledReason = '';
  if (!canRun) {
    if (criticalErrors.length > 0) {
      disabledReason = `Validation errors: ${criticalErrors[0].message}`;
    } else {
      disabledReason = 'Graph structure is invalid';
    }
  }

  return {
    isValid: allErrors.length === 0,
    errors: allErrors.map(e => ({ nodeId: e.nodeId, message: e.message })),
    nodeErrors,
    canRun,
    disabledReason,
  };
}

/**
 * Validate workflow graph structure
 */
const validateGraphStructure = (workflow: Workflow): NodeValidationError[] => {
  const errors: NodeValidationError[] = [];
  
  // Check if there's at least one input node
  const hasInput = workflow.nodes.some(n => n.type === 'input');
  if (!hasInput) {
    errors.push({
      nodeId: 'workflow',
      type: NodeValidationErrorType.MISSING_CONNECTION,
      message: 'Workflow must have at least one Input node',
      severity: 'error',
    });
  }

  // Check if there's at least one agent
  const hasAgent = workflow.nodes.some(n => n.type === 'agent');
  if (!hasAgent) {
    errors.push({
      nodeId: 'workflow',
      type: NodeValidationErrorType.MISSING_CONNECTION,
      message: 'Workflow must have at least one Agent node',
      severity: 'error',
    });
  }

  // Validate edge references
  workflow.edges.forEach(edge => {
    const sourceExists = workflow.nodes.some(n => n.id === edge.source);
    const targetExists = workflow.nodes.some(n => n.id === edge.target);
    
    if (!sourceExists || !targetExists) {
      errors.push({
        nodeId: edge.id,
        type: NodeValidationErrorType.MISSING_CONNECTION,
        message: 'Edge references non-existent nodes',
        severity: 'error',
      });
    }
  });

  return errors;
};

/**
 * Check if graph structure is valid without detailed errors
 */
export const hasValidGraphStructure = (workflow: Workflow): boolean => {
  const hasInput = workflow.nodes.some(n => n.type === 'input');
  const hasAgent = workflow.nodes.some(n => n.type === 'agent');
  
  return hasInput && hasAgent;
};

/**
 * Get specific validation errors for a node
 */
export const getNodeErrors = (nodeId: string, workflow: Workflow): NodeValidationError[] => {
  const node = workflow.nodes.find(n => n.id === nodeId);
  if (!node) return [];
  
  return validateNode(node, workflow);
};
