import { v2 as webdav } from "webdav-server";
import express from "express";
import fs from "fs";

const app = express();
const server = new webdav.WebDAVServer();
const prefix = "[naSWIFT]";

const config = JSON.parse(fs.readFileSync("config.json", "utf-8"));

server.setFileSystem(
  config.folder_name,
  new webdav.PhysicalFileSystem(config.folder),
  (success) => {
    console.log(`${prefix} File System Link ${success ? "OK" : "FAIL"}`);
  },
);

app.use(webdav.extensions.express("/dav", server));

app.listen(config.port, () =>
  console.log(
    `${prefix} WebDAV 서버 가동 중: http://localhost:${config.port}/dav`,
  ),
);
