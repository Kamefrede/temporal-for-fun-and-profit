<script lang="ts">
  import gameOfLifeGif from "/game-of-life.gif";
</script>

<section>
  <div class="p-8 flex flex-col justify-between items-start">
    <h1 class="text-5xl font-bold mb-16">Conway's Game of Life</h1>

    <div class="flex flex-row justify-between items-center">
      <div class="flex flex-col justify-between items-start self-start">
        <span class="text-5xl font-medium">Rules</span>
        <ol class="shadow-lg space-y-2">
          <li class="text-2xl font-normal">
            Any live cell with fewer than two live neighbours dies, as if by
            underpopulation.
          </li>
          <li class="text-2xl font-normal">
            Any live cell with two or three live neighbours lives on to the next
            generation.
          </li>
          <li class="text-2xl font-normal">
            Any live cell with more than three live neighbours dies, as if by
            overpopulation.
          </li>
          <li class="text-2xl font-normal">
            Any dead cell with exactly three live neighbours becomes a live
            cell, as if by reproduction.
          </li>
        </ol>
      </div>
      <img
        src={gameOfLifeGif}
        alt="game of life gif"
        class="h-96 w-96 self-end ml-16"
      />
    </div>
  </div>
</section>
