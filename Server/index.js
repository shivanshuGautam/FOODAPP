import express from "express";
import dotenv from "dotenv";
import AuthRouter from "./src/routes/auth.routes.js";
import connectDB from "./src/config/dbconnection.config.js";
const app = express();

const PORT = 5000;

dotenv.config();



// middleware
app.use(express.json());

// api create
app.use("/auth", AuthRouter);

// app.get("/", (req,res) =>{
//     res.send("Hello shivanshu gautam")
// });

// Default Error Handler
app.use((err, req, res, next) => {
  const ErrMessage = err.message || "Internal Server Error";
  const ErrStatusCode = err.statusCode || 500;

  res.status(ErrStatusCode).json({
    message: ErrMessage,
  });
});

app.listen(PORT, async() => {
  console.log(`Server is running on port ${PORT}`);
  await connectDB();
});

