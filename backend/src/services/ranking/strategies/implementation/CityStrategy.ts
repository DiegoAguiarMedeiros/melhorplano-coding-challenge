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
    if (!prefs.city) {
      console.log("CityStrategy !prefs.city", !prefs.city, 0)
      return 0
    };
    console.log("CityStrategy plan.city", plan.city)
    console.log("CityStrategy prefs.city", prefs.city)
    console.log("CityStrategy plan.city === prefs.city ? this.scoreWeights.match : this.scoreWeights.mismatch", plan.city === prefs.city ? this.scoreWeights.match : this.scoreWeights.mismatch)
    return plan.city === prefs.city ? this.scoreWeights.match : this.scoreWeights.mismatch;
  }
}
