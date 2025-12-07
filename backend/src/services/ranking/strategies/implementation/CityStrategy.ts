import { Plan } from "../../../../models/plan";
import { PlanSearchFilters } from "../../../planService";
import { IStrategies } from "../IStrategies";
import { ScoreWeightRule } from "../weights";


export class CityStrategy implements IStrategies {


  scoreWeights: ScoreWeightRule

  constructor(scoreWeights: ScoreWeightRule) {
    this.scoreWeights = scoreWeights
  }
  score(plan: Plan, prefs: PlanSearchFilters): number {
    if (!prefs.city)return 0;
    return plan.city === prefs.city ? this.scoreWeights.match : this.scoreWeights.mismatch;
  }
}
