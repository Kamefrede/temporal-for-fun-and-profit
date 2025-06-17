import type Reveal from "reveal.js";

export const deckState: { deck: Reveal.Api | undefined } = $state({
  deck: undefined
})
