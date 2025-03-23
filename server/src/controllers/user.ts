import { Request, Response, NextFunction } from "express";
import { NewUserRequestBody } from "../types/types";
import { User } from "../models/user";
import { TryCatch } from "../middlewares/error";

export const newUser = TryCatch(
  async (
    req: Request<{}, {}, NewUserRequestBody>,
    res: Response,
    next: NextFunction
  ) => {
    const { name, email, photo, gender, _id, dob } = req.body;

    const user = await User.create({
      name,
      email,
      photo,
      gender,
      _id,
      dob,
    });
  }
);
