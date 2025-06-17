import { Client, Connection, WorkflowIdConflictPolicy, WorkflowIdReusePolicy } from '@temporalio/client';
import { boardUpdate } from './workflows/update.ts';
import { connectionConfig, namespace, taskQueue } from './common/client.ts';
import {
  gameOfLifeQuery,
  gameOfLifeReset,
  gameOfLifeSignal,
  gameOfLifeSleep,
  gameOfLifeUpdate
} from './workflows/index.ts';
import { gridQuery } from './common/workflows.ts';
import { port } from './common/server.ts';
import { randomUUID } from 'node:crypto';
import { stepSignal } from './workflows/signal.ts';
import { z } from 'zod';
import cors from 'cors';
import express from 'express';

const app = express();

app.use(cors());
app.use(express.json());

// Validation schemas
const GridSchema = z.object({
  board: z.array(z.array(z.boolean())),
  boardSize: z.number().int().positive(),
  generation: z.number().int().min(0),
  population: z.number().int().min(0)
});

const CreateWorkflowSchema = z.object({
  initialGrid: GridSchema,
  maxGenerations: z.number().int().positive().optional(),
  type: z.enum(['query', 'reset', 'signal', 'sleep', 'update'])
});

const WorkflowIdSchema = z.object({
  workflowId: z.string()
});

const RunIdSchema = z.object({
  runId: z.string()
});

// Initialize Temporal client
let client: Client;

async function initializeClient() {
  const connection = await Connection.connect(connectionConfig);

  client = new Client({
    connection,
    namespace
  });
}

// Endpoints
app.options('/workflows', cors());
app.post('/workflows', async (req, res) => {
  try {
    const { initialGrid, maxGenerations, type } = CreateWorkflowSchema.parse(req.body);
    const workflowId = randomUUID();
    const workflowFunctions = {
      query: gameOfLifeQuery,
      reset: gameOfLifeReset,
      signal: gameOfLifeSignal,
      sleep: gameOfLifeSleep,
      update: gameOfLifeUpdate
    };

    const handle = await client.workflow.start(workflowFunctions[type], {
      args: type === 'reset' && maxGenerations ? [initialGrid, maxGenerations] : [initialGrid],
      taskQueue,
      workflowId,
      workflowIdConflictPolicy: WorkflowIdConflictPolicy.TERMINATE_EXISTING,
      workflowIdReusePolicy: WorkflowIdReusePolicy.ALLOW_DUPLICATE
    });

    res.json({
      runId: handle.firstExecutionRunId,
      type,
      workflowId: handle.workflowId
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ details: error.errors, error: 'Validation error' });
    } else {
      console.error('Error creating workflow:', error);
      res.status(500).json({ error: 'Failed to create workflow' });
    }
  }
});

app.get('/workflows/:workflowId/:runId/grid', async (req, res) => {
  try {
    const { workflowId } = WorkflowIdSchema.parse({ workflowId: req.params.workflowId });
    const { runId } = RunIdSchema.parse({ runId: req.params.runId });

    const handle = client.workflow.getHandle(workflowId, runId);
    const grid = await handle.query(gridQuery);

    res.json(grid);
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ details: error.errors, error: 'Validation error' });
    } else {
      console.error('Error querying grid:', error);
      res.status(500).json({ error: 'Failed to query grid' });
    }
  }
});

app.options('/workflows/:workflowId/:runId/step', cors());
app.post('/workflows/:workflowId/:runId/step', async (req, res) => {
  try {
    const { workflowId } = WorkflowIdSchema.parse({ workflowId: req.params.workflowId });
    const { runId } = RunIdSchema.parse({ runId: req.params.runId });
    const { iterations } = z.object({ iterations: z.number().int().positive() }).parse(req.body);

    const handle = client.workflow.getHandle(workflowId, runId);

    await handle.signal(stepSignal, { iterations });

    res.json({ message: `Sent step signal with ${iterations} iterations`, success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ details: error.errors, error: 'Validation error' });
    } else {
      console.error('Error sending step signal:', error);
      res.status(500).json({ error: 'Failed to send step signal' });
    }
  }
});

app.options('/workflows/:workflowId/:runId/update', cors());
app.post('/workflows/:workflowId/:runId/update', async (req, res) => {
  try {
    const { workflowId } = WorkflowIdSchema.parse({ workflowId: req.params.workflowId });
    const { runId } = RunIdSchema.parse({ runId: req.params.runId });
    const { grid } = z.object({ grid: GridSchema }).parse(req.body);

    const handle = client.workflow.getHandle(workflowId, runId);
    const updatedGrid = await handle.executeUpdate(boardUpdate, { args: [grid] });

    res.json(updatedGrid);
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ details: error.errors, error: 'Validation error' });
    } else {
      console.error('Error updating board:', error);
      res.status(500).json({ error: 'Failed to update board' });
    }
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

async function startServer() {
  try {
    await initializeClient();
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
