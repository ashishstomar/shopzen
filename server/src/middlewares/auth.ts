import { User } from "../models/user";
import ErrorHandler from "../utils/utility-class";
import { TryCatch } from "./error";

export const forAdmin = TryCatch(async (req, res, next) => {
  const { id } = req.query;

  if (!id) return next(new ErrorHandler("You need to login first", 401));

  const user = await User.findById(id);

  if (!user) return next(new ErrorHandler("Invalid User ID", 401));

  if (user.role !== "admin")
    return next(new ErrorHandler("Access unauthorized.", 403));

  next();
});
