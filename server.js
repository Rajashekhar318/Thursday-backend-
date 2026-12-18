import "dotenv/config";
import express from "express";
import connectdb from "./config/db.js";
import { deluser, finduser, finduserbyid, update, updateuser, userlist } from "./controller/auth.js";
import authRouter from "./routes/authRoutes.js";
import { tokenjwt } from "./middleware/mymiddle.js";
import { admin } from "./middleware/roleMiddleware.js";
import postRouter from "./routes/postRoutes.js";

const app = express();
app.use(express.json());
await connectdb();

app.get("/", userlist);

app.use("/auth", authRouter);

app.delete("/delete", tokenjwt, deluser);

app.get("/finduser", tokenjwt, admin, finduser);

app.get("/finduserbyid", finduserbyid);

app.patch("/updateuser", tokenjwt, updateuser); 1

app.put("/updateuserbyput", tokenjwt, update);


//Post routes 
app.use("/post", postRouter)


app.listen(3000, () => {
  console.log("listening to port 3000");
});