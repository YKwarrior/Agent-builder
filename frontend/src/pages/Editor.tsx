import React, { useEffect, useState } from 'react';
import { Workflow } from '../types/workflow';
import { validateWorkflow } from '../validation/validateWorkflow';
import { ValidationResult } from '../validation/validationTypes';
import { WorkflowStore, createWorkflowStore } from '../state/workflowStore';
import { defaultWorkflow } from '../templates/defaultWorkflow';
import { Node } from '../components/Node/Node';
import { RunAgentButton } from '../components/RunAgentButton';
import './Editor.css';

/**
 * Main workflow editor page
 * Displays the visual workflow graph with validation and controls
 */
export function Editor() {
  const [store, setStore] = useState<WorkflowStore | null>(null);
  const [workflow, setWorkflow] = useState<Workflow | null>(null);
  const [validation, setValidation] = useState<ValidationResult | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  // Initialize workflow store with default template
  useEffect(() => {
    const newStore = createWorkflowStore(defaultWorkflow);
    setStore(newStore);
    setWorkflow(newStore.getWorkflow());
    setValidation(newStore.getValidation());

    // Subscribe to changes
    const unsubscribe = newStore.subscribe((w, v) => {
      setWorkflow(w);
      setValidation(v);
    });

    return unsubscribe;
  }, []);

  const handleRunAgent = async () => {
    if (!validation?.canRun) return;

    setIsRunning(true);
    try {
      // Simulate workflow execution
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Workflow executed successfully', workflow);
    } catch (error) {
      console.error('Error running workflow:', error);
    } finally {
      setIsRunning(false);
    }
  };

  if (!workflow || !validation || !store) {
    return <div className="editor-loading">Loading editor...</div>;
  }

  return (
    <div className="editor-container">
      <header className="editor-header">
        <h1>{workflow.name}</h1>
        <div className="header-controls">
          <span className={`status-badge ${validation.isValid ? 'valid' : 'invalid'}`}>
            {validation.isValid ? '✓ Valid' : '⚠ Invalid'}
          </span>
        </div>
      </header>

      <div className="editor-content">
        {/* Visual Graph Section */}
        <div className="graph-container">
          <div className="graph-canvas">
            {workflow.nodes.length === 0 ? (
              <div className="empty-state">
                <h2>📋 No nodes yet</h2>
                <p>Start by adding nodes to build your workflow</p>
                <div className="node-templates">
                  <button className="template-button">+ Input</button>
                  <button className="template-button">+ Orchestrator</button>
                  <button className="template-button">+ Agent</button>
                  <button className="template-button">+ Tool</button>
                </div>
              </div>
            ) : (
              <div className="nodes-view">
                {workflow.nodes.map(node => (
                  <Node
                    key={node.id}
                    node={node}
                    errors={validation.nodeErrors[node.id] || []}
                    isSelected={selectedNodeId === node.id}
                    onSelect={setSelectedNodeId}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Validation Panel */}
          <div className="validation-panel">
            <h3>Validation Summary</h3>
            {validation.errors.length === 0 ? (
              <div className="validation-success">
                <span className="check-icon">✓</span>
                <p>All checks passed! Ready to run.</p>
              </div>
            ) : (
              <div className="validation-errors">
                <p className="error-count">{validation.errors.length} issue(s) found:</p>
                <ul className="error-list">
                  {validation.errors.map((error, idx) => (
                    <li key={idx} className="error-item">
                      <span className="error-icon">✗</span>
                      {error.message}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer with Run Button */}
      <footer className="editor-footer">
        <RunAgentButton
          onClick={handleRunAgent}
          isLoading={isRunning}
          validationResult={validation}
        />
      </footer>
    </div>
  );
}
