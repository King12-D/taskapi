import express from "express";
import { createServer } from "http";
import { appRoute } from "./modules/routes.js";

const app = express();
const server = createServer(app);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Configure application routes
app.use("/api/v1", appRoute);

export default server;
