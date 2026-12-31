// The downloadable version. It shows the same build as the browser game.
import { app, BrowserWindow, Menu, net, protocol } from "electron";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "../dist");
const home = "game://app/";
// A fixed address keeps absolute asset paths working and saves in one place.
// Changing it would lose players' saves.
protocol.registerSchemesAsPrivileged([
  {
    scheme: "game",
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      stream: true,
    },
  },
]);
let window;
function open() {
  window = new BrowserWindow({
    width: 1280,
    height: 760,
    minWidth: 375,
    minHeight: 560,
    backgroundColor: "#f7e9ee",
    title: "Beauty and the Americans",
  });
  window.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  window.webContents.on("will-navigate", (event, url) => {
    if (!url.startsWith(home)) event.preventDefault();
  });
  window.webContents.on("before-input-event", (event, input) => {
    if (input.type === "keyDown" && input.key === "F11") {
      window.setFullScreen(!window.isFullScreen());
      event.preventDefault();
    }
  });
  void window.loadURL(home + "index.html");
}
// Two copies at once would overwrite each other's saves.
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on("second-instance", () => {
    if (window?.isMinimized()) window.restore();
    window?.focus();
  });
  app.on("window-all-closed", () => app.quit());
  void app.whenReady().then(() => {
    if (process.platform !== "darwin") Menu.setApplicationMenu(null);
    protocol.handle("game", (request) => {
      const name = decodeURIComponent(new URL(request.url).pathname);
      const file = path.join(root, name === "/" ? "index.html" : name);
      if (!file.startsWith(root + path.sep))
        return new Response("Not found", { status: 404 });
      return net
        .fetch(pathToFileURL(file).href)
        .catch(() => new Response("Not found", { status: 404 }));
    });
    open();
  });
}
