import { Controller, Get } from "@nestjs/common";
import { gameTimeAt, type GameTime } from "@zim-life/shared";

export interface Health {
  ok: true;
  /** The shared city clock as the server sees it. The server's clock is the one that counts. */
  gameTime: GameTime;
}

@Controller("health")
export class HealthController {
  constructor() {}

  @Get()
  get(): Health {
    return { ok: true, gameTime: gameTimeAt(Date.now()) };
  }
}
