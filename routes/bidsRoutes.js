import express from "express";
import {
  createBid,
  deleteAllBids,
  deleteBid,
  getBidsById,
  getUserBidProducts,
  updateAllBids,
  updateBid,
} from "../controllers/bidsController.js";
import { validateToken } from "../middleware/validateToken.js";
import { verifyToken } from "../middleware/verifyToken.js";

export const bidsRouter = express.Router();

bidsRouter.use(validateToken, verifyToken);

bidsRouter.post("/", createBid);

bidsRouter.get("/:id", getBidsById);

bidsRouter.get("/user/product", getUserBidProducts);

bidsRouter.put("/:id", updateBid);

bidsRouter.patch("/:id", updateBid);

bidsRouter.put("/product/:id", updateAllBids);

bidsRouter.patch("/product/:id", updateAllBids);

bidsRouter.delete("/product/:id", deleteAllBids);

bidsRouter.delete("/:id", deleteBid);
