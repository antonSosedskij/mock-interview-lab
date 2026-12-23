// @vitest-environment jsdom

import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils"
import App from "./App.vue";

describe("App: главный компонент", () => {
  const app = mount(App);

  it("Показывает заголовок приложения", () => {
    const header = app.find("h1");

    expect(header.text()).toBe("Mock Interview Lab");
  });
});