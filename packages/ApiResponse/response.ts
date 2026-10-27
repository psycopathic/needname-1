import { Response } from "express";

export const successResponse = (
  res: Response,
  message: {},
  statusCode: number = 200,
) => {
  return res.status(statusCode).json({
    status: "success",
    message,
  });
};

export const errorResponse = (
  res: Response,
  message: {},
  statusCode: number = 400,
) => {
  return res.status(statusCode).json({
    status: "error",
    message,
  });
};
