import { FullscreenCanvas } from "@/components/playground/FullscreenCanvas";
import { SlidingPuzzleGame } from "@/components/playground/SlidingPuzzleGame";

export default function SlidingPuzzlePage() {
  return (
    <FullscreenCanvas backHref="/playground/game" backLabel="Back to Games">
      <SlidingPuzzleGame />
    </FullscreenCanvas>
  );
}
