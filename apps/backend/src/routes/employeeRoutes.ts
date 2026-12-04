import { Router } from "express";
import { employeeController } from "../controllers/employeeController.js";
import { requireUserAuth } from "../middleware/requireUserAuth.js";

const router = Router();

router.get("/departments", employeeController.getDepartments);
router.post("/employees", requireUserAuth, employeeController.createEmployee);

export default router;
