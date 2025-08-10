import express, { Router } from "express";
import { fetchWeather, post } from "../controllor/controllor.js";

const route = express.Router();

route.get("/post", post);
route.get("/fetch/:city", fetchWeather);

export default route;
