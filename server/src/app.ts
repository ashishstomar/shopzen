import dotenv from "dotenv";
dotenv.config();
import express from "express";

// Routes Importing
import userRoute from "./routes/user.js";
import { dbConnect } from "./utils/features.js";

//db connect
dbConnect();

const port = 8080;
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Working with ");
});

// Using Routes
app.use("/api/v1/user", userRoute);

app.listen(port, () => {
  console.log(`Server is working on http://localhost:${port}`);
});
