import bodyParser from "body-parser";
import express, { Router } from "express";
import route from "./route/route.js";
import dotenv from "dotenv";
import cors from "cors";

const app = express();
dotenv.config();

app.use(cors());

app.use(bodyParser.json());

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Listen in port ${PORT}`);
});

app.use("/api", route);
