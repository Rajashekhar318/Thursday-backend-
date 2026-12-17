import { Router, Router } from "express";
import {registerUser, userLogin } from "./controller/auth.js";

const Router = Router()

Router.post('/register', registerUser)
Router.post('/login', userLogin)

export default Router