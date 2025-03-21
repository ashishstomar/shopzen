import mongoose from "mongoose";

const mongoURI: string = process.env.MONGO_URI || "";
export const dbConnect = () => {
  mongoose
    .connect(mongoURI, {
      dbName: "ShopZen",
    })
    .then((c) => console.log(`DB connected to ${c.connection.host}`))
    .catch((e) => console.log(e));
};
