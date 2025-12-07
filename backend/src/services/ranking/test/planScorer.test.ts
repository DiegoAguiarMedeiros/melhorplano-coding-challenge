import { allPlansMock } from "../../planService";
import { PlanScorer } from "../PlanScorer";
import { strategies } from "../strategies/implementation";


describe("PlanScorer", () => {
    it("should prioritize plans from the correct city", () => {
        const scorer = new PlanScorer(strategies);

        const result = scorer.rank(allPlansMock, {
            city: "São Paulo",
        });

        expect(result[0].city).toBe("São Paulo");
    });
    it("should set best true on index 0", () => {
        const scorer = new PlanScorer(strategies);

        const result = scorer.rank(allPlansMock, {
            city: "São Paulo",
        });

        expect(result[0].best).toBe(true);
    });
    it("should prioritize plans from the correct maxPrice", () => {
        const scorer = new PlanScorer(strategies);

        const result = scorer.rank(allPlansMock, {
            maxPrice: 59.9,
        });

        expect(result[0].price).toBe(59.9);
    });
    it("should prioritize plans with the best speed from the maxPrice 69.9", () => {
        const scorer = new PlanScorer(strategies);

        const result = scorer.rank(allPlansMock, {
            maxPrice: 69.9,
        });

        expect(result[0].speed).toBe("150Mbps");
    });
    it("should prioritize plans with the best speed from the maxPrice 59.9", () => {
        const scorer = new PlanScorer(strategies);

        const result = scorer.rank(allPlansMock, {
            maxPrice: 59.9,
        });

        expect(result[0].speed).toBe("60Mbps");
    });
});
