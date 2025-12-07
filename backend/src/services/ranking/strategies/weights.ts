export type ScoreWeightRule = {
    match: number;
    mismatch: number;
};

export type ScoreWeights = {
    city: ScoreWeightRule;
    budget: ScoreWeightRule;
    operator: ScoreWeightRule;
    speed: ScoreWeightRule;
    costBenefit: ScoreWeightRule;
};


export const scoreWeights: ScoreWeights = {
    city: {
        match: 50,
        mismatch: -20,
    },
    budget: {
        match: 40,
        mismatch: -30,
    },
    operator: {
        match: 30,
        mismatch: -10,
    },
    speed: {
        match: 20,
        mismatch: -10,
    },
    costBenefit: {
        match: 100,
        mismatch: -100,
    },
};
