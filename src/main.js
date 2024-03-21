import App from "./App.svelte";
import { registerSW } from "virtual:pwa-register";
import "./app.pcss";
if (window.self !== window.top) {
  // Inside an iframe
  document.body.classList.add("app");
}
const app = new App({
  target: document.getElementById("app"),
});
const updateSW = registerSW({
  onNeedRefresh() {},
  onOfflineReady() {},
});

export default app;
