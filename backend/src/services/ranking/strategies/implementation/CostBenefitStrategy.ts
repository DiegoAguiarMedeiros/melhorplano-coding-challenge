import { Plan } from "../../../../models/plan";
import { parseMbps } from "../../../../utils/parseMbps";
import { PlanSearchFilters } from "../../../planService";
import { IStrategies } from "../IStrategies";
import { ScoreWeightRule } from "../weights";



export class CostBenefitStrategy implements IStrategies {
  scoreWeights: ScoreWeightRule
  constructor(scoreWeights: ScoreWeightRule) {
    this.scoreWeights = scoreWeights
  }
  score(plan: Plan, prefs: PlanSearchFilters): number {
    const speedMbps = parseMbps(plan.speed);
    if (!plan.price || plan.price === 0) return 0;
    const ratio = speedMbps / plan.price;
    if (prefs.maxPrice && prefs.maxPrice < plan.price) return Math.round(ratio * this.scoreWeights.mismatch)
    if (prefs.minPrice && prefs.minPrice > plan.price) return Math.round(ratio * this.scoreWeights.mismatch)
    return Math.round(ratio * this.scoreWeights.match);
  }
}
