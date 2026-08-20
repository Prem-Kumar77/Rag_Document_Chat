import * as authService from "../services/auth.service.js";
import { AppError } from "../middleware/error-handler.js";

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      throw new AppError("Name, email, and password are all required.");
    }
    if (password.length < 6) {
      throw new AppError("Password must be at least 6 characters long.");
    }

    const result = await authService.register({ name, email, password });
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new AppError("Email and password are required.");
    }

    const result = await authService.login({ email, password });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function logout(req, res) {
  res.json({ message: "Logged out." });
}

export async function me(req, res, next) {
  try {
    const user = await authService.getUserById(req.userId);
    res.json({ user });
  } catch (err) {
    next(err);
  }
}
