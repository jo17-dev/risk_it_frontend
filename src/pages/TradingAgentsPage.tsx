import { Button, IconButton, Stack, Typography } from "@mui/material";
import SideBar from "../layouts/SideBar";
import Header from "../layouts/auth/Header";
import MainTitle from "../components/MainTitle";
import DataTable from "../components/DataTable";
import type {CustomNotif, CustomNotifType, CustomResponse, DataTableRef, PaginationModel, TraderAgent } from "../helpers/types";
import { useEffect, useRef, useState } from "react";
import type { GridColDef } from "@mui/x-data-grid/models/colDef";
import AddIcon from '@mui/icons-material/Add';
import type { GridRowId } from "@mui/x-data-grid";
import CustomisableModal from "../components/modals/CustomisableModal";
import DeleteIcon from '@mui/icons-material/Delete';
import ModeEditIcon from '@mui/icons-material/ModeEdit';
import { Link } from "react-router-dom";
import { baseBackendUrl, endpointTradingAgent } from "../helpers/common";
import axios, { AxiosError, type AxiosResponse } from "axios";
import Notification from "../components/Notification";

const TradingAgentsPage = ()=>{

    const [tradingAgents, setTradingAgents] = useState<TraderAgent[]>([]);

    const [modalDatas, setModalsData] = useState<string | number | any>(undefined); // datas that will be passed to confirm / cancel hanlder function in modal

    const dataTableRef = useRef<DataTableRef>(null);

    const [modalOpened, setModalOpened] = useState<boolean>(false); // modal opening state
    
    // notifications datas manager
    const [notifDatas, setNotifDatas] = useState<CustomNotif>({
            content: "",
            notifType: "success",
            isDisplayed: false
        });

    const deleteTradingAgent = (id:string)=>{

        console.log("removed trading agent::", id);
        axios.delete(baseBackendUrl + endpointTradingAgent, {
            params: {
                id: id
            }
        })
        .then((value: AxiosResponse<CustomResponse>)=>{
            dataTableRef.current?.refresh();
            console.log("operarion reusssie", value.data);
        })
        .catch((reason: AxiosError<CustomResponse>)=>{
        console.error(reason.request);
        console.log(" echec de l'operation ")
        })
        .finally(()=>{

        });

    }

    // a hook-like function to open the toast
    const setIsToastOpened = (value: boolean)=>{
        setNotifDatas((prev)=>{
            return {
                ...prev,
                isDisplayed: value
            }
        });
    }

    const handleDeleteTradingAgent = (id: GridRowId )=>{ // delete btn handler (in the page)
        console.log("trying to delete item from subs: ", id);
        setModalsData(id.toString());
        setModalOpened(true);
    }


    // traint agent fetcher
    const fetchTradingAgents = (paginationModel: PaginationModel)=>{

        return axios.get(baseBackendUrl + endpointTradingAgent, {
            params: {
                page: paginationModel.page,
                pageSize: paginationModel.pageSize
            }
        })
    }
    


    const columns: GridColDef<TraderAgent>[] = [
        {
            field: "id",
            headerName: "ID",
            width: 100
        },
        {
            field: "name",
            headerName: "Name",
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center'
        },
        {
            field: "platform",
            headerName: "Platform",
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center'
        },
        {
            field: "status",
            headerName: "Status",
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center',
            renderCell: (params)=>{
                return <Typography 
                    padding={'0.8rem'} 
                    color={params?.value == "connected" ? "success" : "warning"} 
                    > 
                        {params?.value}
                    </Typography>
            }
        },
        {
            field: "connectedProvidersNber",
            headerName: "Subscribed providers",
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center',
            valueGetter: (_value, row)=>{
                return row?.seed?.connectedProvidersNber
            }
        },
        {
            field: "createdAt",
            headerName: "Added At",
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center',
            valueGetter: (_value, row)=>{
                return row.createdAt.toLocaleDateString() + ' ' + row.createdAt.toLocaleTimeString()
            }
        },
        {
            field: "updatedAt",
            headerName: "Updated At",
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center',
            valueGetter: (_value, row)=>{
                return row.createdAt.toLocaleTimeString()
            }
        },
        {
            field: "actions",
            headerName: "Actions",
            width: 50,
            flex: 1,
            align: 'center',
            headerAlign: 'center',
            sortable: false,
            filterable: false,
            renderCell: (params)=> {

                const id = params.id;

                return (
                    <Stack direction={'row'} spacing={2} justifyContent={'center'}>

                
                        <Link to={'/dashboard/trading_agents/'+id}>
                            <IconButton title="Edit this trading agent" onClick={ ()=>{
                            } }>
                                <ModeEditIcon color="primary" />
                            </IconButton>
                        </Link>

                        <IconButton title="Remove this trading agent" onClick={ ()=>{
                        handleDeleteTradingAgent(id)
                        } }>
                        <DeleteIcon color="error" />
                        </IconButton>
                    
                    </Stack>
                )
            }

        }
    ];
    useEffect(()=>{

        setTradingAgents(
            ()=>{
                let providersList: TraderAgent[] = [];
                for(let i=0; i< 34; i++ ){
                    providersList.push(
                        {
                            id: (i+1).toString(),
                            name: (i % 3 == 0) ? ("testAgent_"+i) : ("crptAgent_"+i),
                            platform: (i % 3 == 0) ? "kucoin" : "binance",
                            status: (i % 5 == 0) ? "disconnected" : "connected",
                            createdAt: new Date(),
                            updatedAt: new Date(),
                            seed: {
                                signalTradedNber: Math.floor(Math.random() * 100),
                                connectedProvidersNber: (i % 5) == 0 ? 3 : 2,
                            }
                        }
                    );
                }

                return providersList;
            }
        )
    }, []);


    const styles = {
        mainContentContainer: {
            width: "95%",
            marginInline: "auto"
        },
        btn: {
            width: "fit-content"
        }
    }
    
    return (
        <>
        <Stack direction={"row"}>
            <SideBar />
            <Stack>
                <Header />
                <Stack sx={styles.mainContentContainer}>
                    <MainTitle content="My trading agents" />
                    <Link to={"/dashboard/trading_agents/add"}>  
                        <Button 
                            variant="contained" 
                            sx={styles.btn}
                            
                            >              
                                <AddIcon />
                                add a Trading agent
                        </Button>
                    </Link>
                    <DataTable fetchRows={fetchTradingAgents} rows={tradingAgents} cols={columns} ref={dataTableRef} />
                    <CustomisableModal datas={modalDatas} open={modalOpened} setOpen={setModalOpened}  onActionCanceled={()=>{}} onActionconfirmed={deleteTradingAgent} />
                </Stack>
            </Stack>
        </Stack>
        <Notification 
            content={notifDatas.content}
            notifType={notifDatas.notifType}
            isToastOpened={notifDatas.isDisplayed}
            setIsToastOpened={setIsToastOpened}
        />
        </>
    )
}


export default TradingAgentsPage;