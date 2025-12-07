import { Plan } from "../../../../models/plan";
import { PlanSearchFilters } from "../../../planService";
import { IStrategies } from "../IStrategies";
import { ScoreWeightRule } from "../weights";


export class BudgetStrategy implements IStrategies {

  scoreWeights: ScoreWeightRule

  constructor(scoreWeights: ScoreWeightRule) {
    this.scoreWeights = scoreWeights
  }

  score(plan: Plan, prefs: PlanSearchFilters): number {
    if (!prefs.maxPrice) return 0;
    if (plan.price <= prefs.maxPrice) return this.scoreWeights.match;
    return this.scoreWeights.mismatch;
  }
}
