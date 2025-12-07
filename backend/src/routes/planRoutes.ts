import { Router } from "express";
import {
  allPlans,
  filteredPlans,
  planSearch,
  recommend,
} from "../controllers/planController";

const router = Router();

router.get("/", allPlans);
router.get("/filtered", filteredPlans);
router.get("/recommend", recommend);
router.get("/search", planSearch);

export default router;
