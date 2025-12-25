import { Workflow, WorkflowNode } from '../types/workflow';
import { validateWorkflow } from '../validation/validateWorkflow';
import { ValidationResult } from '../validation/validationTypes';

/**
 * Workflow state management store
 * Handles workflow state, validation, and operations
 */

export class WorkflowStore {
  private workflow: Workflow;
  private validation: ValidationResult | null = null;
  private listeners: Set<(workflow: Workflow, validation: ValidationResult) => void> = new Set();

  constructor(initialWorkflow: Workflow) {
    this.workflow = initialWorkflow;
    this.validate();
  }

  /**
   * Get current workflow
   */
  getWorkflow(): Workflow {
    return this.workflow;
  }

  /**
   * Get current validation result
   */
  getValidation(): ValidationResult | null {
    return this.validation;
  }

  /**
   * Validate workflow and update state
   */
  validate(): ValidationResult {
    this.validation = validateWorkflow(this.workflow);
    this.notifyListeners();
    return this.validation;
  }

  /**
   * Update a node in the workflow
   */
  updateNode(nodeId: string, updates: Partial<WorkflowNode>): void {
    const nodeIndex = this.workflow.nodes.findIndex(n => n.id === nodeId);
    if (nodeIndex !== -1) {
      this.workflow.nodes[nodeIndex] = { ...this.workflow.nodes[nodeIndex], ...updates };
      this.validate();
    }
  }

  /**
   * Add a new node to the workflow
   */
  addNode(node: WorkflowNode): void {
    this.workflow.nodes.push(node);
    this.validate();
  }

  /**
   * Remove a node from the workflow
   */
  removeNode(nodeId: string): void {
    this.workflow.nodes = this.workflow.nodes.filter(n => n.id !== nodeId);
    this.workflow.edges = this.workflow.edges.filter(
      e => e.source !== nodeId && e.target !== nodeId
    );
    this.validate();
  }

  /**
   * Add an edge between nodes
   */
  addEdge(sourceId: string, targetId: string): void {
    const edgeId = `${sourceId}-${targetId}`;
    if (!this.workflow.edges.some(e => e.id === edgeId)) {
      this.workflow.edges.push({
        id: edgeId,
        source: sourceId,
        target: targetId,
      });
      this.validate();
    }
  }

  /**
   * Remove an edge
   */
  removeEdge(edgeId: string): void {
    this.workflow.edges = this.workflow.edges.filter(e => e.id !== edgeId);
    this.validate();
  }

  /**
   * Check if workflow can run
   */
  canRun(): boolean {
    return this.validation?.canRun ?? false;
  }

  /**
   * Get disabled reason if workflow can't run
   */
  getDisabledReason(): string | undefined {
    return this.validation?.disabledReason;
  }

  /**
   * Subscribe to workflow changes
   */
  subscribe(listener: (workflow: Workflow, validation: ValidationResult) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  /**
   * Notify all listeners of changes
   */
  private notifyListeners(): void {
    if (this.validation) {
      this.listeners.forEach(listener => listener(this.workflow, this.validation!));
    }
  }
}

/**
 * Create a new workflow store instance
 */
export const createWorkflowStore = (initialWorkflow: Workflow): WorkflowStore => {
  return new WorkflowStore(initialWorkflow);
};
