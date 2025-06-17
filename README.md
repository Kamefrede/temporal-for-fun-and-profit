# Temporal for Fun and Profit

An interactive presentation about Temporal.io built with Svelte, demonstrating core concepts through Conway's Game of Life examples. This presentation covers workflows, activities, queries, signals, updates, and resets using hands-on demos.

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- Docker and Docker Compose
- Yarn

### Running the Project

1. **Install dependencies**:

   ```bash
   yarn install
   ```

2. **Start Docker services** (Temporal server and UI):

   ```bash
   yarn deps:up
   ```

3. **Start the Temporal worker** (in a separate terminal):

   ```bash
   yarn worker:watch
   ```

4. **Start the API server** (in another terminal):

   ```bash
   yarn server:watch
   ```

5. **Start the development server** (in another terminal):

   ```bash
   yarn dev
   ```

6. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

The presentation will be available as an interactive slideshow. You can access the Temporal UI at `http://localhost:8080` to see workflows in action.
