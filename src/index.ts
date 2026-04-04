import express from "express";
import dotenv from "dotenv";
import { auth } from "./utils/auth";
import { toNodeHandler } from "better-auth/node";

dotenv.config();

const app = express();

app.all("/api/auth/*", toNodeHandler(auth));

app.use(express.json());

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
