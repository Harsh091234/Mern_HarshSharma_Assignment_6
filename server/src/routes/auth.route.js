
import express from 'express';
import { register, logout, login, getProfile,toggleRole,switchRoleToAdmin
} from '../controllers/auth.controller.js';
import {  protectRoute } from '../middlewares/auth.middleware.js';

const router = express.Router();



router.post('/register', register);
router.post('/login', login);



router.post('/logout', logout);
router.get("/profile", protectRoute, getProfile);




//switch roles
router.post("/:userId/role", protectRoute, switchRoleToAdmin);
router.patch("/toggle-role", protectRoute, toggleRole);



export default router;