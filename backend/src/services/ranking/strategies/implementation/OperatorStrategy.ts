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
    if (!prefs.operator) {
      console.log("OperatorStrategy !prefs.operator", !prefs.operator, 0)
      return 0
    };
    console.log("OperatorStrategy plan.operator", plan.operator)
    console.log("OperatorStrategy prefs.operator", prefs.operator)
    console.log("OperatorStrategy plan.operator === prefs.operator ? this.scoreWeights.match : this.scoreWeights.mismatch", plan.operator === prefs.operator ? this.scoreWeights.match : this.scoreWeights.mismatch)
    return plan.operator === prefs.operator ? this.scoreWeights.match : this.scoreWeights.mismatch;
  }
}
