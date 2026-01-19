//const express = require('express'); same as hadi ma tst3mlhach psq f package.json rak dayr module 
import express from "express";
import cors from "cors"
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import notesRoute from "./routes/notesRoutes.js"


dotenv.config();
const app = express();
const port = process.env.Port;


// middleware
app.use(express.json());
app.use(
    cors({
        origin : "http://localhost:5173",
    })
);
app.use("/",notesRoute);

// connect to DB then start the server (so that if u have an err in DB the server won't start)
connectDB().then(() =>{ 
    app.listen(port, () => {
        console.log("app start at : http://localhost:",port);
    });
});
