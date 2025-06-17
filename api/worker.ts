import * as activities from './activities/index.ts';
import { NativeConnection, Worker } from '@temporalio/worker';
import { connectionConfig, namespace, taskQueue } from './common/client.ts';
import { resolve } from 'node:path';

async function run() {
  const connection = await NativeConnection.connect(connectionConfig);

  const worker = await Worker.create({
    activities,
    connection,
    namespace,
    taskQueue,
    workflowsPath: resolve(import.meta.dirname, 'workflows/index.ts')
  });

  await worker.run();
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
