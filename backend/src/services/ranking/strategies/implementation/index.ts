import { IStrategies } from "../IStrategies";
import { CityStrategy } from "./CityStrategy";
import { BudgetStrategy } from "./BudgetStrategy";
import { SpeedStrategy } from "./SpeedStrategy";
import { OperatorStrategy } from "./OperatorStrategy";
import { scoreWeights } from "../weights";
import { CostBenefitStrategy } from "./CostBenefitStrategy";

export const strategies: IStrategies[] = [
  new CityStrategy(scoreWeights.city),
  new BudgetStrategy(scoreWeights.budget),
  new SpeedStrategy(scoreWeights.speed),
  new OperatorStrategy(scoreWeights.operator),
  new CostBenefitStrategy(scoreWeights.costBenefit),
];
