import { Plan } from "../../../../models/plan";
import { parseMbps } from "../../../../utils/parseMbps";
import { PlanSearchFilters } from "../../../planService";
import { IStrategies } from "../IStrategies";
import { ScoreWeightRule } from "../weights";

export class SpeedStrategy implements IStrategies {


  scoreWeights: ScoreWeightRule

  constructor(scoreWeights: ScoreWeightRule) {
    this.scoreWeights = scoreWeights
  }
  score(plan: Plan, prefs: PlanSearchFilters): number {
    if (!prefs.minDataCap) return 0;
    const planSpeed = parseMbps(plan.speed);
    return planSpeed >= prefs.minDataCap ? this.scoreWeights.match : this.scoreWeights.mismatch;
  }
}
