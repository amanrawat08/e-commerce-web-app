import type { NextFunction, Response, Request } from "express";
import * as authService from "../services/auth.service.js";

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await authService.registerService(req.body);

    res.status(200).json({
      message: true,
      data: result,
    });
  } catch (error: unknown) {
    let message = "Unknown error";

    if (error instanceof Error) {
      message = error.message;
    }
    console.log(message);

    res.status(400).json({
      status: false,
      message,
    });
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await authService.loginService(req.body);
    res.status(200).json({
      message: true,
      data: result,
    });
  } catch (error) {
    let message = "Unknown error";

    if (error instanceof Error) {
      message = error.message;
    }
    console.log(message);

    res.status(400).json({
      status: false,
      message,
    });
  }
};

export const getMe = async (req: Request, res: Response) => {
  // res.status(200).json({ success: true, data: req.user });
};
