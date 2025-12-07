import { Plan } from "../../../../models/plan";
import { parseMbps } from "../../../../utils/parseMbps";
import { PlanSearchFilters } from "../../../planService";
import { IStrategies } from "../IStrategies";
import { ScoreWeightRule } from "../weights";

export class SpeedStrategy implements IStrategies {

    
      scoreWeights: ScoreWeightRule 
    
      constructor(scoreWeights: ScoreWeightRule ){
        this.scoreWeights = scoreWeights
      }
    score(plan: Plan, prefs: PlanSearchFilters): number {
        if (!prefs.minDataCap) {
            console.log("SpeedStrategy !prefs.minDataCap", !prefs.minDataCap, 0)
            return 0
        };;
        const planSpeed = parseMbps(plan.speed);

        console.log("OperatorStrategy planSpeed", planSpeed)
        console.log("OperatorStrategy prefs.minDataCap", prefs.minDataCap)
        console.log("OperatorStrategy planSpeed >= prefs.minDataCap ? this.scoreWeights.match : this.scoreWeights.mismatch", planSpeed >= prefs.minDataCap ? this.scoreWeights.match : this.scoreWeights.mismatch)
        return planSpeed >= prefs.minDataCap ? this.scoreWeights.match : this.scoreWeights.mismatch;
    }
}
