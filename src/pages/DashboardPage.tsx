import {Stack, Typography} from "@mui/material";
import Header from "../layouts/auth/Header";
import SideBar from "../layouts/SideBar";
import MainTitle from "../components/MainTitle";
import { useEffect, useState} from "react";
import axios, { AxiosError, type AxiosResponse } from "axios";
import { baseBackendUrl, endpointFlow } from "../helpers/common";
import { type TradingWorkflow, type CustomResponse, type TradingWorkflowLink, type TraderAgent, type Provider } from "../helpers/types";
import { useNavigate, type NavigateFunction } from "react-router-dom";
const DashboardPage = ()=>{


    const navigate: NavigateFunction = useNavigate();
    // loading effect
    const [loading, setLoading] = useState<boolean>(false);

    // whole workflow 
    const [tradingWorkflow, setTradingWorkflow] = useState<TradingWorkflow>([]);

    // whole styles
    const styles = {
        mainContentContainer: {
            width: "95%",
            marginInline: "auto"
        }
    }


    const fetchFlow = ()=>{
        setLoading(true);
        axios.get(baseBackendUrl + endpointFlow)
        .then((value: AxiosResponse<CustomResponse>)=>{
            setTradingWorkflow(()=>{

                const result:TradingWorkflowLink[] = [];

                value.data.datas?.list.forEach((listItem: {provider: any, tradingAgents: any[]})=>{
                    console.log("-- iteration..");
                    if(listItem.tradingAgents.length > 0){
                        result.push(
                            ...listItem.tradingAgents?.map((linkItem: any)=>{
                                return {
                                    provider: listItem.provider == null ? null : {
                                        ...listItem.provider,
                                        id: listItem.provider._id,
                                        _id: undefined
                                    } as Provider,
                                    tradingAgent: {
                                        ...linkItem,
                                        id: linkItem._id,
                                        _id: undefined
                                    } as TraderAgent
                                } as TradingWorkflowLink
                            })
                        );
                    }else{
                        result.push({
                            provider: listItem?.provider as Provider || null,
                            tradingAgent: null
                        });
                    }
                });

                console.log(result);
                return result;
            });
        })
        .catch((reason: AxiosError<CustomResponse>)=>{
            console.error(reason);
            navigate("/500");
        })
        .finally(()=>{
            setLoading(false);
        })
    } 

    useEffect(()=>{
        fetchFlow();
    }, [])
    

    return(
        <Stack direction={"row"}>
            <SideBar />
            <Stack>
                <Header />
                <Stack sx={styles.mainContentContainer} >
                    <MainTitle content="Dashboard page" />
                    <Typography> DOnnées recup:: </Typography>
                    <Typography> donées {tradingWorkflow?.length || "Not good buddy"} </Typography>
                </Stack>
            </Stack>
        </Stack>
    )
}

export default DashboardPage;