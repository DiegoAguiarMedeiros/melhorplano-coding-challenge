import { Plan } from "../models/plan";
import { handleMinSpeed, handleMaxPrice } from "./planService";

let plans: Plan[];
beforeAll(() => {
    plans = [
        {
            id: 1,
            name: "Basic",
            speed: "100Mbps",
            price: 99,
            operator: "Operator A",
            city: "São Paulo",
            dataCap: 100,
        },
        {
            id: 2,
            name: "Plus",
            speed: "300Mbps",
            price: 129,
            operator: "Operator B",
            city: "Rio de Janeiro",
            dataCap: 200,
        },
        {
            id: 3,
            name: "Ultra",
            speed: "500Mbps",
            price: 199,
            operator: "Operator C",
            city: "Belo Horizonte",
            dataCap: 300,
        },
    ];
});


describe("handleMinSpeed", () => {

    it("should return all plans when minSpeed is not provided", () => {
        const result = handleMinSpeed(plans);
        expect(result).toHaveLength(3);
    });

    it("should filter plans with speed greater than or equal to minSpeed", () => {
        const result = handleMinSpeed(plans, 300);
        expect(result).toEqual([
            plans[1],
            plans[2],
        ]);
    });

    it("should return an empty array when no plans match the minSpeed", () => {
        const result = handleMinSpeed(plans, 1000);
        expect(result).toEqual([]);
    });
});

describe("handleMaxPrice", () => {

    it("should return all plans when maxPrice is not provided", () => {
        const result = handleMaxPrice(plans);
        expect(result).toHaveLength(3);
    });

    it("should filter plans with price lower than maxPrice", () => {
        const result = handleMaxPrice(plans, 150);
        expect(result).toEqual([
            plans[0],
            plans[1],
        ]);
    });

    it("should return an empty array when no plans match maxPrice", () => {
        const result = handleMaxPrice(plans, 50);
        expect(result).toEqual([]);
    });
});