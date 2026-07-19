  import express from "express";
  import {
    RegisterUser,
  //   LoginUser,
  //   LogoutUser,
  } from "../controllers/auth.controller.js";

  const router = express.Router();

  router.post("/register", RegisterUser);
  // router.post("loginuser", LoginUser);
  // router.get("logoutuser", LogoutUser);

  export default router;


