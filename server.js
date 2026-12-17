import "dotenv/config";
import express from "express";
import { mymiddle } from "./middleware/mymiddle.js";
import { User } from "./models/schema.js";
import mongoose from "mongoose";
import connectdb from "./config/db.js";
import { deluser, finduser, update, updateuser} from "./controller/auth.js";
import authRouter from "./routes/authRoutes.js";

const app = express();

app.use(express.json());


connectdb();

app.get("/", (req, res) => {
  res.status(200).send("This is get method!");
});

app.use('/auth', authRouter)

app.delete('/delete', deluser)

app.get('/finduser', finduser)

app.patch('/updateuser', updateuser)

app.get('/updateuserbyput', update)

app.listen(3000, () => {
  console.log("listening to 3000...");
});
