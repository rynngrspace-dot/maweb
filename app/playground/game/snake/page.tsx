import { FullscreenCanvas } from "@/components/playground/FullscreenCanvas";
import { SnakeGame } from "@/components/playground/SnakeGame";

export default function SnakeGamePage() {
  return (
    <FullscreenCanvas backHref="/playground/game" backLabel="Back to Games">
      <SnakeGame />
    </FullscreenCanvas>
  );
}
