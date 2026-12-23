// @vitest-environment jsdom

import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils"
import App from "./App.vue";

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
