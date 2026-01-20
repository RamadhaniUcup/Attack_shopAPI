import express  from "express";
import {getorders,getordersByID,createorders,updateorders,deleteorders} from "../controllers/paymentController.js"
const router = express.Router();

router.get("/", getorders );
router.post("/", createorders);
router.get("/:id", getordersByID);
router.put("/:id", updateorders);
router.delete("/:id", deleteorders);

export default router;