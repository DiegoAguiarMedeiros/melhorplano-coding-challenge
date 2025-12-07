import { Plan } from "../../../../models/plan";
import { PlanSearchFilters } from "../../../planService";
import { IStrategies } from "../IStrategies";
import { ScoreWeightRule } from "../weights";


export class BudgetStrategy implements IStrategies {

  scoreWeights: ScoreWeightRule 

  constructor(scoreWeights: ScoreWeightRule ){
    this.scoreWeights = scoreWeights
  }

  score(plan: Plan, prefs: PlanSearchFilters): number {
    if (!prefs.maxPrice) {
      console.log("BudgetStrategy !prefs.maxPrice", !prefs.maxPrice, 0)
      return 0
    };
    if (plan.price <= prefs.maxPrice) {
      console.log("BudgetStrategy plan.price", plan.price)
      console.log("BudgetStrategy plan.maxPrice", prefs.maxPrice)
      console.log("BudgetStrategy plan.price <= prefs.maxPrice", plan.price <= prefs.maxPrice, this.scoreWeights.match)
      return this.scoreWeights.match
    };
    return this.scoreWeights.mismatch;
  }
}
