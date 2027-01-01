import "dotenv/config";

import express from "express";
import cors from "cors";
const app = express();
// disable the x-powered-by header for security reasons 
app.disable("x-powered-by");
app.use(express.json());

app.use(cors());




export default app;