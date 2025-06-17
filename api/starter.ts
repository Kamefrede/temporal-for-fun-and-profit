import { Client, Connection } from '@temporalio/client';
import { connectionConfig, namespace, taskQueue } from './common/client.ts';
import { gameOfLifeSignal } from './workflows/index.ts';
import { randomUUID } from 'node:crypto';

async function run(): Promise<void> {
  const connection = await Connection.connect(connectionConfig);

  const client = new Client({
    connection,
    namespace
  });

  await client.workflow.start(gameOfLifeSignal, {
    args: [
      {
        board: Array.from({ length: 10 }, () => Array.from({ length: 10 }, () => Math.random() < 0.3)),
        boardSize: 10,
        generation: 0,
        population: 0
      }
    ],
    taskQueue,
    workflowId: randomUUID()
  });
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
