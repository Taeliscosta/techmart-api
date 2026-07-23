import { Router } from "express";

import * as controller from "../controllers/orderController.js";

import auth from "../middlewares/auth.js";
import authorize from "../middlewares/authorize.js";

const router = Router();

router.post(
    "/",
    auth,
    authorize("cliente"),
    controller.create
);

router.get(
    "/",
    auth,
    authorize("cliente"),
    controller.list
);

export default router;