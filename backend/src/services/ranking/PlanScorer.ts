

import { Plan } from "../../models/plan";
import { PlanSearchFilters } from "../planService";
import { strategies } from "./strategies/implementation";
import { IStrategies } from "./strategies/IStrategies";

class PlanScorer {
  private strategies: IStrategies[] = [];

  constructor(strategies: IStrategies[]) {
    this.strategies = strategies;
  }

  rank(plans: Plan[], prefs: PlanSearchFilters): Plan[] {
     const rankedplans = plans
      .map(plan => {
        const score = this.strategies.reduce(
          (sum, s) => sum + s.score(plan, prefs),
          0
        );
        console.log("-----------------------------------------------------------")
        return { ...plan, score };
      })
      .sort((a, b) => b.score - a.score);
      
      rankedplans[0].best = true;

      return rankedplans;
  }
}

export default new PlanScorer(strategies);