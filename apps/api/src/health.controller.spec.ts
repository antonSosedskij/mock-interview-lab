import { beforeEach, describe, expect, it } from "@jest/globals";
import { HealthController } from "./health.controller";

describe("HealthController: контроллер проверки API", () => {
  let healthController: HealthController;

  beforeEach(() => {
    healthController = new HealthController();
  });

  it("Возвращает успешный результат при проверке", () => {
    expect(healthController.health()).toEqual({
      ok: true,
    });
  });
});
