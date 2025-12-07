import { Plan } from "../../../../models/plan";
import { PlanSearchFilters } from "../../../planService";
import { IStrategies } from "../IStrategies";
import { ScoreWeightRule } from "../weights";


export class OperatorStrategy implements IStrategies {

  
    scoreWeights: ScoreWeightRule 
  
    constructor(scoreWeights: ScoreWeightRule ){
      this.scoreWeights = scoreWeights
    }
  score(plan: Plan, prefs: PlanSearchFilters): number {
    if (!prefs.operator)  return 0;
    return plan.operator === prefs.operator ? this.scoreWeights.match : this.scoreWeights.mismatch;
  }
}
