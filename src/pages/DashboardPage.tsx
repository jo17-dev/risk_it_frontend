import {Box, Stack, useTheme} from "@mui/material";
import Header from "../layouts/auth/Header";
import SideBar from "../layouts/SideBar";
import MainTitle from "../components/MainTitle";
import { useCallback, useEffect, useState} from "react";
import axios, { AxiosError, type AxiosResponse } from "axios";
import { baseBackendUrl, endpointFlow } from "../helpers/common";
import { type TradingWorkflow, type CustomResponse, type TradingWorkflowLink, type TraderAgent, type Provider, type IconNodeType } from "../helpers/types";
import { useNavigate, type NavigateFunction } from "react-router-dom";
import { ReactFlow, Background, Controls, applyNodeChanges, type Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import IconNode from "../components/workflow/IconNode";
import getIconFromNatvicePlatform from "../helpers/getIconLinkFromNativePlatform";


// Ajoutez cette constante avant le composant DashboardPage
const nodeTypes = {
  iconNode: IconNode,
};

const DashboardPage = ()=>{

    const currentTheme = useTheme();


    const navigate: NavigateFunction = useNavigate();
    // loading effect
    const [loading, setLoading] = useState<boolean>(false);

    // whole workflow 
    const [tradingWorkflow, setTradingWorkflow] = useState<TradingWorkflow>([]);

    const [nodes, setNodes] = useState<IconNodeType[]>([]);

    const [edges, setEdges] = useState<Edge[]>([]);


    const fetchFlow = ()=>{
        setLoading(true);
        axios.get(baseBackendUrl + endpointFlow)
        .then((value: AxiosResponse<CustomResponse>)=>{
            setTradingWorkflow(()=>{

                const result:TradingWorkflowLink[] = [];

                value.data.datas?.list.forEach((listItem: {provider: any, tradingAgents: any[]})=>{
                    // console.log("-- iteration..");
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
                            provider: listItem.provider == null ? null : {
                                ...listItem.provider,
                                id: listItem.provider._id,
                                _id: undefined
                            } as Provider,
                            tradingAgent: null
                        });
                    }
                });

                parseWorkflowtoNodesAndEdges(result);
                return result;

            });
        })
        .catch((reason: AxiosError<CustomResponse>)=>{
            console.error(reason);
            navigate("/500");
            return;
        })
        .finally(()=>{
            setLoading(false);
        })
    } 

    // adding & positionning nodes on the flow + settting edges

    const parseWorkflowtoNodesAndEdges = (tradingWorkflow: TradingWorkflowLink[])=>{

        const xGap = 500; // gap on xdirection
        const yGap = 80; // gap on y direction

        const positionTradingAgent = {
            x: xGap,
            y: -1 * yGap
        }

        const positionProvider = {
            x: Math.random()* 20,
            y: (-1*tradingWorkflow.length * yGap)/2
        }

        tradingWorkflow.forEach((item: TradingWorkflowLink)=>{
            const tradinAgent = item.tradingAgent;
            const provider = item.provider;
            // console.log("parsing provider", provider);
            if(tradinAgent != null){
                setNodes((prev)=>{
                    positionTradingAgent.y = positionTradingAgent.y + yGap;
                    return [
                        ...prev,
                        {
                            id: tradinAgent.id,
                            position: {
                                x: positionTradingAgent.x,
                                y: positionTradingAgent.y,
                            },
                            data: {
                                header: tradinAgent.name,
                                icon: getIconFromNatvicePlatform(tradinAgent.platform),
                                footer: "Trading agent "+tradinAgent.status
                            },
                            type: 'iconNode'
                        }
                    ]
                })
            }

            if(provider != null){
                setNodes((prev)=>{
                    positionProvider.y = positionProvider.y + yGap;
                    return [
                        ...prev,
                        {
                            id: provider.id,
                            position: {
                                x: positionProvider.x,
                                y: positionProvider.y,
                            },
                            data: {
                                header: provider.platformName,
                                icon: getIconFromNatvicePlatform(provider.platform),
                                footer: "Provider - "+provider.status
                            },
                            type: 'iconNode'
                        }
                    ]
                })
                
            }

            if(provider!=null && tradinAgent!=null){
                addEdge(provider.id, tradinAgent.id);
            }
        })
    }


    const addEdge = (providerId:string, tradingAgentId:string)=>{
        setEdges(
            (prev)=>{


                return [
                    ...prev,
                    {
                        id: (prev.length +1).toString(),
                        source: providerId,
                        target: tradingAgentId,
                        animated: true
                    }
                ]
            }
        )
    }

    useEffect(()=>{
        fetchFlow();
    }, []);


    // whole styles
    const styles = {
        mainContentContainer: {
            width: "95%",
            marginInline: "auto"
        },
        chartSpace: {
            width: "100%",
            height: "80vh",
        },
        chartControl: {
            color: currentTheme.palette.primary.main
        }
    }

    const onNodesChange = useCallback((changes:any) => {
        setNodes((nds) => applyNodeChanges(changes, nds));
    }, []);


    return(
        <Stack direction={"row"}>
            <SideBar />
            <Stack>
                <Header />
                <Stack sx={styles.mainContentContainer} >
                    <MainTitle content="Dashboard page" />
                    <Box sx={styles.chartSpace} >
                        <ReactFlow nodes={nodes} nodeTypes={nodeTypes} nodesDraggable={true} edges={edges} onNodesChange={onNodesChange}>
                            <Background />
                            <Controls style={styles.chartControl} />
                        </ReactFlow>
                    </Box>
                </Stack>
            </Stack>
        </Stack>
    )
}

export default DashboardPage;