import { Workflow, WorkflowNode } from '../types/workflow';

/**
 * Default workflow template for first-time users
 * Structure: Input → Orchestrator → Agent → Tool
 */

export const defaultWorkflow: Workflow = {
  id: 'default-workflow',
  name: 'My First Workflow',
  createdAt: new Date(),
  updatedAt: new Date(),
  nodes: [
    {
      id: 'input-node-1',
      type: 'input',
      name: 'User Input',
      instructions: 'Receives user queries and context',
    },
    {
      id: 'orchestrator-node-1',
      type: 'orchestrator',
      name: 'Workflow Orchestrator',
      instructions: 'Routes requests to appropriate agents based on input type',
    },
    {
      id: 'agent-node-1',
      type: 'agent',
      name: 'Main Agent',
      instructions: 'Primary agent that processes requests and coordinates with tools',
      tools: ['tool-node-1'],
    },
    {
      id: 'tool-node-1',
      type: 'tool',
      name: 'Example Tool',
      schema: {
        name: 'example_tool',
        description: 'Example tool for demonstration',
        parameters: {
          type: 'object',
          properties: {},
        },
        executeCode: 'return { result: "Tool executed successfully" };',
      },
    },
  ],
  edges: [
    {
      id: 'edge-input-orchestrator',
      source: 'input-node-1',
      target: 'orchestrator-node-1',
    },
    {
      id: 'edge-orchestrator-agent',
      source: 'orchestrator-node-1',
      target: 'agent-node-1',
    },
    {
      id: 'edge-agent-tool',
      source: 'agent-node-1',
      target: 'tool-node-1',
    },
  ],
};

/**
 * Create a new empty workflow with basic structure
 */
export const createEmptyWorkflow = (): Workflow => {
  return {
    id: `workflow-${Date.now()}`,
    name: 'New Workflow',
    createdAt: new Date(),
    updatedAt: new Date(),
    nodes: [],
    edges: [],
  };
};

/**
 * Create a new node from template
 */
export const createNodeFromTemplate = (type: 'input' | 'orchestrator' | 'agent' | 'tool'): WorkflowNode => {
  const templates: Record<string, WorkflowNode> = {
    input: {
      id: `input-${Date.now()}`,
      type: 'input',
      name: 'Input Node',
      instructions: 'Define your input structure and parameters here',
    },
    orchestrator: {
      id: `orchestrator-${Date.now()}`,
      type: 'orchestrator',
      name: 'Orchestrator Node',
      instructions: 'Orchestrate the flow of data through your agents',
    },
    agent: {
      id: `agent-${Date.now()}`,
      type: 'agent',
      name: 'Agent Node',
      instructions: 'Define the agent behavior and capabilities',
      tools: [],
    },
    tool: {
      id: `tool-${Date.now()}`,
      type: 'tool',
      name: 'Tool Node',
      schema: {
        name: 'my_tool',
        description: 'Tool description',
        parameters: {
          type: 'object',
          properties: {},
        },
        executeCode: 'return null;',
      },
    },
  };

  return templates[type] || templates.agent;
};
