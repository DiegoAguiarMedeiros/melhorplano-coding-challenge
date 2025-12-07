import { Plan } from "../../../models/plan";
import { PlanSearchFilters } from "../../planService";
import { ScoreWeightRule } from "./weights";

export interface IStrategies {
  scoreWeights: ScoreWeightRule; 
  score(plan: Plan, prefs: PlanSearchFilters): number
}
