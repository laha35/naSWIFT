import { v2 as webdav } from "webdav-server";
import express from "express";
import fs from "fs";
import { basicAuth } from "./auth.js";

const app = express();
const server = new webdav.WebDAVServer();
const prefix = "[naSWIFT]";

const config = JSON.parse(fs.readFileSync("config.json", "utf-8"));

// Ensure folder exists
if (!fs.existsSync(config.folder)) {
  fs.mkdirSync(config.folder, { recursive: true });
  console.log(`${prefix} Created folder: ${config.folder}`);
}

server.setFileSystem(
  config.folder_name,
  new webdav.PhysicalFileSystem(config.folder),
  (success) => {
    console.log(`${prefix} File System Link ${success ? "OK" : "FAIL"}`);
  },
);

// Health check endpoint
app.get("/", (_req, res) => {
  res.json({ status: "ok", name: config.folder_name, version: "1.0.0" });
});

// Apply basic auth middleware to WebDAV routes
app.use("/dav", basicAuth(), webdav.extensions.express("/dav", server));

app.listen(config.port, () =>
  console.log(
    `${prefix} WebDAV server running: http://localhost:${config.port}/dav`,
  ),
);