import {Stack } from "@mui/material";
import SideBar from "../layouts/SideBar";
import Header from "../layouts/auth/Header";
import MainTitle from "../components/MainTitle";
import PricingPlan from "../components/PricingPlan";
import { pricingPlans } from "../mocks/pricing.mock";

const PricingPage = ()=>{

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