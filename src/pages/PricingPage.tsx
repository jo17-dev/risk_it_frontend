import {Stack } from "@mui/material";
import SideBar from "../layouts/SideBar";
import Header from "../layouts/auth/Header";
import MainTitle from "../components/MainTitle";
import PricingPlan from "../components/PricingPlan";

const PricingPage = ()=>{

    const pricingPlans = [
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

    const styles = {
        mainContentContainer: {
            width: "95%",
            marginInline: "auto"
        },
        pricingContainer: {
            justifyItems: 'center',
            marginInline: 'auto',
            width: 'fit-content',
            marginTop: '4rem'
        },
    }

    return (
        <Stack direction={"row"}>
            <SideBar />
            <Stack>
                <Header />
                <Stack sx={styles.mainContentContainer}>
                    <MainTitle content="Pricing plans" />
                    <Stack spacing={8} direction={'row'} sx={styles.pricingContainer}>
                        {
                            pricingPlans.map((value, index)=>
                            <PricingPlan 
                             name={value.name} 
                             description={value.description} 
                             price={value.price} 
                             actionText={value.actionText}
                             advantages={value.advantages}
                             isCurrentPlan={value.isCurrentPlan}
                             isPlanAvaliable={value.isPlanAvaliable}
                             key={index}
                            />
                            )
                        }
                    </Stack>
                </Stack>
            </Stack>
        </Stack>
    )
}

export default PricingPage;