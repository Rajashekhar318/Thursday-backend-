import "dotenv/config";
import express from "express";
import connectdb from "./config/db.js";
import { deluser, finduser, update, updateuser, userlist } from "./controller/auth.js";
import authRouter from "./routes/authRoutes.js";
import { tokenjwt } from "./middleware/mymiddle.js";
import { admin } from "./middleware/roleMiddleware.js";

const app = express();
app.use(express.json());
await connectdb();

app.get("/", userlist);

app.use("/auth", authRouter);

app.delete("/delete", tokenjwt, deluser);

app.get("/finduser", tokenjwt, admin, finduser);

app.patch("/updateuser", tokenjwt, updateuser);1

app.put("/updateuserbyput", tokenjwt, update);

app.listen(3000, () => {
  console.log("listening to port 3000 !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!");
});