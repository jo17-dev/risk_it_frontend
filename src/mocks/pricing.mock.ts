import type { PricingPlanItem } from "../helpers/types";

export const pricingPlans:PricingPlanItem[] = [
        {
            name: "Free",
            description: "Free access for Beta users",
            price: "0$ forever",
            actionText: "Sign up for free",
            advantages: [
                "test functionalities early",
                "save 25% on your next plan",
                "Ask for the feature you want",
            ],
            isCurrentPlan: true,
            isPlanAvaliable: true,
        },
        {
            name: "Standard",
            description: "Recommended for experienced users",
            price: "15.99/month",
            actionText: "Buy now",
            advantages: [
                "Free access to admin signals",
                "Add sell your own provider",
                "Free access to admin signals",
            ],
            isCurrentPlan: false,
            isPlanAvaliable: true,
        },
        {
            name: "VIP",
            description: "Recommended for biginers",
            price: "19.99/month",
            actionText: "Buy now",
            advantages: [
                "All of the standard package",
                " get AI signals",
                "Live help at scheduled time",
            ],
            isCurrentPlan: false,
            isPlanAvaliable: false,
        },
    ];