import express from "express";
import { newUser, getAllUsers, getUser, deleteUser } from "../controllers/user";

const app = express.Router();

//new user create route-  /api/v1/user/new
app.post("/new", newUser);

//get all user route-  /api/v1/user/all
app.get("/all", getAllUsers);

//get user route-  /api/v1/user/dynamicID
app.get("/:id", getUser);

//delete user route - /api/v1/user/dynamicID
app.delete("/:id", deleteUser);

export default app;
