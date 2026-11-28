import Phaser from "phaser";
import { gameTimeAt } from "@zim-life/shared";
import { formatGameTime } from "./hud";

/**
 * Stage 0 placeholder scene: proves Phaser boots in the phone browser and reads the shared city clock.
 * No visuals here are design: the real look arrives as Claude Design handoffs (docs/PLAN.md Stage 1).
 */
class BootScene extends Phaser.Scene {
  private clockText?: Phaser.GameObjects.Text;

  constructor() {
    super("boot");
  }

  create(): void {
    const { width, height } = this.scale;
    this.add.text(width / 2, height / 2 - 24, "Zim Life", { fontFamily: "sans-serif", fontSize: "32px", color: "#ffffff" }).setOrigin(0.5);
    this.clockText = this.add
      .text(width / 2, height / 2 + 24, "", { fontFamily: "sans-serif", fontSize: "18px", color: "#bbbbbb" })
      .setOrigin(0.5);
  }

  update(): void {
    const t = gameTimeAt(Date.now());
    this.clockText?.setText(formatGameTime(t));
    this.cameras.main.setBackgroundColor(t.isNight ? "#0b1020" : "#2a4d2a");
  }
}

new Phaser.Game({
  type: Phaser.AUTO,
  parent: "game",
  scale: { mode: Phaser.Scale.RESIZE, width: 360, height: 720 },
  scene: [BootScene],
});
