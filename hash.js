import bcrypt from "bcrypt";
import fs from "fs";

const saltRounds = 11;

/**
 * Hash a plaintext password.
 */
export async function hashPassword(password) {
  return await bcrypt.hash(password, saltRounds);
}

/**
 * Verify a password against its bcrypt hash.
 */
export async function verifyPassword(password, hashedPassword) {
  return await bcrypt.compare(password, hashedPassword);
}

/**
 * Add or update a user in config.json.
 * Call from CLI: node -e "import('./hash.js').then(m => m.addUser('user', 'pass'))"
 */
export async function addUser(username, password) {
  const config = JSON.parse(fs.readFileSync("config.json", "utf-8"));
  const hashed = await hashPassword(password);
  config.users = config.users || {};
  config.users[username] = hashed;
  fs.writeFileSync("config.json", JSON.stringify(config, null, 2) + "\n");
  console.log(`User "${username}" added/updated.`);
}