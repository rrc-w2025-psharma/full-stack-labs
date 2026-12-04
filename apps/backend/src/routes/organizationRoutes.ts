import { Router } from "express";
import { organizationController } from "../controllers/organizationController.js";
import { requireUserAuth } from "../middleware/requireUserAuth.js";

const router = Router();

router.get("/roles", organizationController.getRoles);
router.post("/roles", requireUserAuth, organizationController.createRole);

export default router;
