import { Router } from "express";
import * as controller from "../controllers/productController.js";

import auth from "../middlewares/auth.js";
import authorize from "../middlewares/authorize.js";

const router = Router();

router.get("/", controller.list);

router.get("/:id", controller.get);

router.post(
    "/",
    auth,
    authorize("vendedor"),
    controller.create
);

router.put(
    "/:id",
    auth,
    authorize("vendedor"),
    controller.update
);

router.delete(
    "/:id",
    auth,
    authorize("vendedor"),
    controller.remove
);

export default router;