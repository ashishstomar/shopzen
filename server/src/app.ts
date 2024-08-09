import express from "express";
const port = 6969;
const app = express();

app.listen(port, () => {
  console.log(`Server is working on http://localhost:${port}`);
});
