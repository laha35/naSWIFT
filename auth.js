// WebDAV Basic Auth middleware for naSWIFT
import { verifyPassword } from "./hash.js";
import fs from "fs";

const prefix = "[naSWIFT:auth]";

function loadUsers() {
  try {
    const config = JSON.parse(fs.readFileSync("config.json", "utf-8"));
    return config.users || {};
  } catch {
    return {};
  }
}

export function basicAuth() {
  return async (req, res, next) => {
    // Check if auth is configured
    const users = loadUsers();
    if (Object.keys(users).length === 0) {
      console.warn(`${prefix} No users configured — all access allowed (INSECURE!)`);
      return next();
    }

    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Basic ")) {
      res.setHeader("WWW-Authenticate", 'Basic realm="naSWIFT WebDAV"');
      return res.status(401).send("Authentication required");
    }

    try {
      const base64 = authHeader.slice(6);
      const [username, password] = Buffer.from(base64, "base64").toString().split(":");
      const hashed = users[username];
      if (!hashed || !(await verifyPassword(password, hashed))) {
        return res.status(401).send("Invalid credentials");
      }
      console.log(`${prefix} Authenticated: ${username}`);
    } catch {
      return res.status(401).send("Authentication failed");
    }

    next();
  };
}