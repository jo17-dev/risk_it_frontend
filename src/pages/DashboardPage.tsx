import {Box, Stack, useTheme} from "@mui/material";
import Header from "../layouts/auth/Header";
import SideBar from "../layouts/SideBar";
import MainTitle from "../components/MainTitle";
import { useCallback, useEffect, useState} from "react";
import axios, { AxiosError, type AxiosResponse } from "axios";
import { baseBackendUrl, blueHalfLogoPath, endpointFlow } from "../helpers/common";
import { type TradingWorkflow, type CustomResponse, type TradingWorkflowLink, type TraderAgent, type Provider, type IconNodeType, type CustomNotif, type ModalContent } from "../helpers/types";
import { useNavigate, type NavigateFunction } from "react-router-dom";
import { ReactFlow, Background, Controls, applyNodeChanges, type Edge, type Connection } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import IconNode from "../components/workflow/IconNode";
import getIconFromNatvicePlatform from "../helpers/getIconLinkFromNativePlatform";
import Notification from "../components/Notification";
import { StatusCode } from "../helpers/StatusCode";
import CustomisableModal from "../components/modals/CustomisableModal";
import BouncingLoader from "../components/animations/BouncingLoader";


// custom nodetypes for reactflow
const nodeTypes = {
  iconNode: IconNode,
};

const modalContent: ModalContent = {
    title: "Warning!",
    body: "Do you really want to cut this link ?"
}

const DashboardPage = ()=>{

    const currentTheme = useTheme();

    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [targetEdgForModal, setTargetEdgForModal] = useState<Edge | null>(null);


    const edgeIdSeparator ="___"; // used to separate tradingId & providerId while building edge ids.


    const navigate: NavigateFunction = useNavigate();
    // loading effect
    const [loading, setLoading] = useState<boolean>(false);

    // whole workflow 
    const [tradingWorkflow, setTradingWorkflow] = useState<TradingWorkflow>([]);

    const [nodes, setNodes] = useState<IconNodeType[]>([]);

    const [edges, setEdges] = useState<Edge[]>([]);

    // notifications datas manager
    const [notifDatas, setNotifDatas] = useState<CustomNotif>({
            content: "",
            notifType: "success",
            isDisplayed: false
    });

    // a hook-like function to open the toast
    const setIsToastOpened = (value: boolean)=>{
        setNotifDatas((prev)=>{
            return {
                ...prev,
                isDisplayed: value
            }
        });
    }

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
                parseEdge(provider.id, tradinAgent.id);
            }
        })
    }


    // parse a specific edge given both providerId and tradingAgentId
    const parseEdge = (providerId:string, tradingAgentId:string)=>{
        setEdges(
            (prev)=>{

                // filter only uniques values to skip duplicates stuffs. 
                // honestly i don't know why there's duplicate values. one day i will figure it out..
                const uniqueValues = prev.filter((value)=> value.id != providerId + edgeIdSeparator + tradingAgentId);

                return [
                    ...uniqueValues,
                    {
                        // id: (prev.length +1).toString(),
                        id: providerId + edgeIdSeparator + tradingAgentId,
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
        },
        sidebar: {
            color: currentTheme.palette.common.white
        }
    }

    // managment of dragging effect
    const onNodesChange = useCallback((changes:any) => {
        setNodes((nds) => applyNodeChanges(changes, nds));
    }, []);


    // verify if a given id belong to a trading agent or not
    const isTradingAgent = (targetId:string)=>{
        let i=0;
        while(i< tradingWorkflow.length){
            if(tradingWorkflow[i].tradingAgent?.id == targetId){
                return true;
            }

            i++;
        }

        return false;
    }

    // verify if a given id belong to a provider or not
    const isProvider = (targetId:string)=>{
        let i=0;
        console.log("testing if provider ", tradingWorkflow.length);
        while(i< tradingWorkflow.length){
            console.log("it -- ", i, " ", tradingWorkflow[i].provider?.id)
            if(tradingWorkflow[i].provider?.id == targetId){
                return true;
            }

            i++;
        }

        return false;
    }


    // verify if the connxion is valid: (selr connexon not allowed)
    const isConnexionValid = (connection: Connection)=>{
        console.log(connection.source);
        console.log(connection.target);
        console.log("is provider: ", isProvider(connection.source))
        console.log("is trader agent: ", isTradingAgent(connection.target))
        if(
            isProvider(connection.source) && 
            isTradingAgent(connection.target) && 
            connection.source != connection.target
        ){
            return true;
        }

        return false;
    };

    // 2. Gestion des connexions (création d'edges)
    const onConnect = useCallback(
        (connection: Connection) => {
            console.log("connexion", connection);
            if(isConnexionValid(connection)){
                // ici on est cens.é faire la req et retrouver le resultat avant de retourner les bon trucs
                axios.post(baseBackendUrl + endpointFlow, {
                    providerId: connection.source,
                    tradingAgentId: connection.target
                })
                .then((value: AxiosResponse<CustomResponse>)=>{
                    console.log("sucess", value.data);
                    setNotifDatas({
                        ...notifDatas,
                        content : "The connexion the was successfull !",
                        notifType: "success",
                    });

                    setEdges((prev)=>{
                        return [
                            ...prev,
                            {
                                id: connection.source + edgeIdSeparator + connection.target,
                                source: connection.source,
                                target: connection.target
                            }
                        ]
                    })
                    
                }).catch((reason: AxiosError<CustomResponse>)=>{
                    console.error(reason.response?.data)
                    setNotifDatas({
                        ...notifDatas,
                        content : "Sorry, this connection was not valid",
                        notifType: "error",
                    });
                })
                .finally(()=>{
                    setIsToastOpened(true);
                })
                return ;
            }else{
                
                setNotifDatas({
                    ...notifDatas,
                    content : "Sorry, this connection was not valid",
                    notifType: "error",
                });

                setIsToastOpened(true);
            }

            return;
        },
        [edges, tradingWorkflow]
    );


    // detele a workflow link
    const deleteEdge = (edge: Edge)=>{

        const providerId = edge.source;
        const tradingAgentId = edge.target;
        console.log("deleting workflow link");

        axios.delete(baseBackendUrl + endpointFlow, {
            params: {
                providerId: providerId,
                tradingAgentId: tradingAgentId
            }
        })
        .then(()=>{
            setNotifDatas({
                ...notifDatas,
                content : "The related link has successfully been removed",
                notifType: "success",
            });

            // removing the link
            setEdges((prev)=>{
                return prev.filter(value=>value.id != edge.id)
            });
        })
        .catch((reason: AxiosError<CustomResponse>)=>{

            setNotifDatas({
                ...notifDatas,
                content : "Sorry about that: " +
                    reason.response?.data.code.map(
                    (value) => StatusCode[value]
                    ).join('. '),
                notifType: "error",
            });
        })
        .finally(()=>{
            setIsToastOpened(true);
        })

    }


    const onEdgeClick = (_e:React.MouseEvent, edge:Edge)=>{
        console.log("clicked on edge:", edge.id);
        setTargetEdgForModal(edge);
        setIsModalOpen(true);

    }

    // handler when we click on a node. i want to redirect to the view if possible
    const onNodeClick = (_e:React.MouseEvent, targetNode:IconNodeType)=>{
        console.log("showing infos of the clicked node...");
        if(isTradingAgent(targetNode.id)){
            navigate("/dashboard/trading_agents/"+targetNode.id)
        }
    }

    return(
        <>
        <Stack direction={"row"}>
            <SideBar />
            <Stack>
                <Header />
                <Stack sx={styles.mainContentContainer} >
                    <MainTitle content="Dashboard page" />
                    <Box sx={styles.chartSpace} >
                        {
                            loading ?
                            <BouncingLoader
                            size={50}
                            />
                            :
                            <ReactFlow nodes={nodes} 
                            onEdgeClick={onEdgeClick} 
                            nodeTypes={nodeTypes} 
                            nodesDraggable={true} 
                            edges={edges} 
                            onConnect={onConnect} 
                            onNodesChange={onNodesChange}
                            onNodeClick={onNodeClick}>
                                <Background />
                                <Controls style={styles.chartControl} />
                            </ReactFlow>
                        }

                    </Box>
                </Stack>
            </Stack>
        </Stack>
        <CustomisableModal 
         open={isModalOpen} 
         datas={targetEdgForModal}
         setOpen={setIsModalOpen}  
         onActionconfirmed={deleteEdge}
         onActionCanceled={()=>{ setTargetEdgForModal(null) }}
         content={modalContent}
        />
        <Notification 
            content={notifDatas.content}
            notifType={notifDatas.notifType}
            isToastOpened={notifDatas.isDisplayed}
            setIsToastOpened={setIsToastOpened}
        />
        </>
    )
}

export default DashboardPage;