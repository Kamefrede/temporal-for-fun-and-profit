import type { Grid } from '../types/board';
import { defineQuery } from '@temporalio/workflow';

export const sleepAmount = '1500ms';
export const gridQuery = defineQuery<Grid, []>('grid');
