import { Router } from "express";

import * as controller from "../controllers/sellerController.js";

import auth from "../middlewares/auth.js";
import authorize from "../middlewares/authorize.js";

const router = Router();

router.get(
    "/sales",
    auth,
    authorize("vendedor"),
    controller.list
);

router.get(
    "/sales/:product_id",
    auth,
    authorize("vendedor"),
    controller.byProduct
);

export default router;