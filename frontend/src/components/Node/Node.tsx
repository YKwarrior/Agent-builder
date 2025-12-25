import React, { useMemo } from 'react';
import { WorkflowNode, NodeValidationError } from '../../types/workflow';
import { NodeErrorTooltip } from './NodeErrorTooltip';
import './Node.css';

interface NodeProps {
  node: WorkflowNode;
  errors?: NodeValidationError[];
  isSelected?: boolean;
  onSelect?: (nodeId: string) => void;
}

/**
 * Workflow node component with validation visual feedback
 * Displays red border for invalid nodes and error tooltip on hover
 */
export function Node({ node, errors = [], isSelected = false, onSelect }: NodeProps) {
  const hasErrors = errors.length > 0;
  const criticalErrors = errors.filter(e => e.severity === 'error');
  
  // Get node type display name
  const getNodeTypeName = (type: string): string => {
    const typeMap: Record<string, string> = {
      'input': 'Input',
      'orchestrator': 'Orchestrator',
      'agent': 'Agent',
      'tool': 'Tool',
    };
    return typeMap[type] || type;
  };

  // Get node type color
  const getNodeColor = (type: string): string => {
    const colorMap: Record<string, string> = {
      'input': '#e3f2fd',
      'orchestrator': '#f3e5f5',
      'agent': '#e8f5e9',
      'tool': '#fff3e0',
    };
    return colorMap[type] || '#f5f5f5';
  };

  return (
    <div
      className={`node ${node.type} ${isSelected ? 'selected' : ''} ${hasErrors ? 'has-errors' : ''}`}
      style={{
        backgroundColor: getNodeColor(node.type),
        borderColor: criticalErrors.length > 0 ? '#d32f2f' : '#bdbdbd',
        borderWidth: criticalErrors.length > 0 ? '3px' : '1px',
      }}
      onClick={() => onSelect?.(node.id)}
    >
      <div className="node-header">
        <div className="node-type-badge">{getNodeTypeName(node.type)}</div>
        {criticalErrors.length > 0 && <div className="error-indicator">!</div>}
      </div>

      <div className="node-content">
        <div className="node-name">{node.name}</div>
        {node.instructions && (
          <div className="node-instructions">{node.instructions.substring(0, 50)}...</div>
        )}
      </div>

      {errors.length > 0 && (
        <NodeErrorTooltip errors={errors} nodeId={node.id} />
      )}
    </div>
  );
}
