import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import prisma from "../db/prisma.js";
import env from "../config/env.js";
import { AppError } from "../middleware/error-handler.js";

const SALT_ROUNDS = 10;

function createToken(userId) {
  return jwt.sign({ userId }, env.jwtSecret, { expiresIn: "7d" });
}

export async function register({ name, email, password }) {
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new AppError("An account with this email already exists.", 409);
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  const user = await prisma.user.create({
    data: { name, email, passwordHash },
  });

  const token = createToken(user.id);
  return { token, user: { id: user.id, name: user.name, email: user.email } };
}

export async function login({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new AppError("Invalid email or password.", 401);
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);
  if (!passwordMatches) {
    throw new AppError("Invalid email or password.", 401);
  }

  const token = createToken(user.id);
  return { token, user: { id: user.id, name: user.name, email: user.email } };
}

export async function getUserById(userId) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    throw new AppError("User not found.", 404);
  }
  return { id: user.id, name: user.name, email: user.email };
}
