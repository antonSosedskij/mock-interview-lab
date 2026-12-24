// @vitest-environment jsdom

import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils"
import App from "./App.vue";
import { SCROLL_RESTORATION_CAPTURE_DEFAULT, SCROLL_RESTORATION_RESTORE_DEFAULT, ScrollRestoration } from "vue-router/experimental";
import { createMemoryHistory, createRouter } from "vue-router";
import router from "./router/index.js";

async function mountAt(path: string) {
  const testRouter = createRouter({
    history: createMemoryHistory(),
    routes: router.options.routes,
  });

  await testRouter.push(path);
  await testRouter.isReady();

  return mount(App, {
    global: {
      plugins: [
        [
          ScrollRestoration,
          {
            router: testRouter,
            capture: SCROLL_RESTORATION_CAPTURE_DEFAULT,
            restore: SCROLL_RESTORATION_RESTORE_DEFAULT,
          },
        ],
        testRouter,
      ],
    },
  });
}

describe("App: главный компонент", () => {
  const app = mount(App);

  it("Показывает заголовок приложения", () => {
    const header = app.find("h1");

    expect(header.text()).toBe("К собеседованиюготовятся заранее.");
  });

  it("Показывает шаги и неактивные кнопки будущих функций", () => {
    expect(app.findAll(".step")).toHaveLength(3);
    expect(app.findAll("button")).toHaveLength(3);
    expect(app.findAll("button").every((button) => button.attributes("disabled") !== undefined)).toBe(true);
  });
});
