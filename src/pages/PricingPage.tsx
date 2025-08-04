import {Stack } from "@mui/material";
import SideBar from "../layouts/SideBar";
import Header from "../layouts/auth/Header";
import MainTitle from "../components/MainTitle";
import PricingPlan from "../components/PricingPlan";
import { useEffect, useState } from "react";
import { type CustomResponse, type PricingPlanItem } from "../helpers/types";
import axios, { AxiosError, type AxiosResponse } from "axios";
import { baseBackendUrl, endpointGetAllPricingPlans } from "../helpers/common";
import { useNavigate, type NavigateFunction } from "react-router-dom";

const PricingPage = ()=>{

    const [pricingPlans, setPricingPlan] = useState<PricingPlanItem[]>([]);

    const navigate:NavigateFunction = useNavigate();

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

    useEffect(()=>{
        axios.get(baseBackendUrl + endpointGetAllPricingPlans)
        .then((value: AxiosResponse<CustomResponse>)=>{
            console.log("values got:: ", value.data);
            setPricingPlan(
                value.data.datas?.pricingPlans.map(
                    (item:PricingPlanItem)=> item
                )
            )
        })
        .catch((reason: AxiosError<CustomResponse>)=>{
            console.error(reason);
            navigate("/500");
        })
    }, []);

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
                             _id={value._id}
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