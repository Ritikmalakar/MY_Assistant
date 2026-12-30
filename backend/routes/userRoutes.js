import express from 'express'
import isAuth from '../middleware/isAuth.js';
import { askByAss, getAllUser, updateAssistant } from '../controller/userController.js';
const router = express.Router();
router.get("/getUser", isAuth, getAllUser)
router.post("/updateAss", isAuth, updateAssistant)
router.post("/command", isAuth, askByAss)
export default router