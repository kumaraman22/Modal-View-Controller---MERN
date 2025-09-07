const express = require("express");
const {connectMongoDB} = require("./connection")
const userRouter = require("./routes/user");

const { type } = require("os");
const { logReqRes } = require("./middlewares/user");

const app = express();
const PORT = 8000;

// Connection
connectMongoDB("mongodb://127.0.0.1:27017/aman-soni").then(()=>
    console.log("mongodb is connectedd")
);

//Routes
app.use("/api/users", userRouter);

//Middleware
app.use(logReqRes("log.txt"));
app.use(express.urlencoded({extended: false}));




app.listen(PORT, () => console.log(`Server running at port:${8000}`));
