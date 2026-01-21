import bcrypt from "bcrypt";

const saltRounds = 11;

export async function hashPassword(password) {
  return await bcrypt.hash(password, saltRounds);
}

export async function verifyPassword(password, hashedPassword) {
  return await bcrypt.compare(password, hashedPassword);
}
