import { Button, IconButton, Stack, Typography } from "@mui/material";
import SideBar from "../layouts/SideBar";
import Header from "../layouts/auth/Header";
import MainTitle from "../components/MainTitle";
import DataTable from "../components/DataTable";
import type { Provider } from "../helpers/types";
import { useEffect, useState } from "react";
import type { GridColDef } from "@mui/x-data-grid/models/colDef";
import AddIcon from '@mui/icons-material/Add';
import type { GridRowId } from "@mui/x-data-grid";
import CustomisableModal from "../components/modals/CustomisableModal";
import AddCircleRoundedIcon from '@mui/icons-material/AddCircleRounded';
import RemoveCircleOutlineRoundedIcon from '@mui/icons-material/RemoveCircleOutlineRounded';
import { Link } from "react-router-dom";

const ProvidersMarketPage = ()=>{

    const [providers, setProviders] = useState<Provider[]>([]);

    const [modalDatas, setModalsData] = useState<string | number | any>(undefined); // datas that will be passed to confirm / cancel hanlder function in modal

    const [modalAction, setModalAction] = useState<"subscribe" | "unsubscribe">("subscribe");


    const [modalOpened, setModalOpened] = useState<boolean>(false); // modal opening state

    const subscribeToProvider = (id:string)=>{
        console.log("subscribed to the provider :: ", id, "!")
    }


    const unsubscribeToProvider = (id:string)=>{
        setProviders(()=>{
            return providers.filter(
                (value)=> value.id != id
            )
        });
        console.log("removed subscription::", id);
    }

    const handleRemoveSubscription = (id: GridRowId )=>{ // delete btn handler (in the page)
        console.log("trying to delete item from subs: ", id);
        setModalsData(id.toString());
        setModalAction("unsubscribe");
        setModalOpened(true);
    }

    const handleAddSubscription = (id: GridRowId)=>{ // edit but handleer (in the page)
        console.log("trying to subs to item wanted here ", id)
        setModalsData(id.toString());
        setModalAction("subscribe");
        setModalOpened(true);
    }

    


    const columns: GridColDef<Provider>[] = [
        {
            field: "id",
            headerName: "ID",
            width: 100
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
            field: "owner",
            headerName: "Owner",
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
                    color={params?.value == "connected" ? "success" : "error"} 
                    > 
                        {params?.value}
                    </Typography>
            }
        },
        {
            field: "subscribersNumber",
            headerName: "subscribers",
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center',
            valueGetter: (_value, row)=>{
                return row.seed?.subscribersNumber
            }
        },
        {
            field: "avgSignalsPerDay",
            headerName: "AVG signals/day",
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center',
            valueGetter: (_value, row)=>{
                return row.seed?.avgSignalsPerDay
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
                return row.createdAt.toLocaleTimeString()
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
                    parseInt(id.toString()) % 5 != 0 ?
                    <IconButton title="Subscribe to this provider" onClick={ ()=>{
                        handleAddSubscription(id)
                    } }>
                        <AddCircleRoundedIcon color="success" />
                    </IconButton>
                    :
                    <IconButton title="Remove this provider from your subscriptions" onClick={ ()=>{
                        handleRemoveSubscription(id)
                    } }>
                        <RemoveCircleOutlineRoundedIcon color="error" />
                    </IconButton>
                )
            }

        }
    ];

    const handleAddProviderClick = ()=>{

    }

    useEffect(()=>{

        setProviders(
            ()=>{
                let providersList: Provider[] = [];
                for(let i=0; i< 34; i++ ){
                    providersList.push(
                        {
                            id: (i+1).toString(),
                            platformName: (i % 3 == 0) ? "Telegram" : "Instagram",
                            platform: (i % 3 == 0) ? "Telegram" : "Instagram",
                            status: (i % 5 == 0) ? "disconnected" : "connected",
                            owner: ("bob_12"+i),
                            createdAt: new Date(),
                            updatedAt: new Date(),
                            seed: {
                                subscribersNumber: Math.floor(Math.random() * 100),
                                avgSignalsPerDay: 1.45,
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
        <Stack direction={"row"}>
            <SideBar />
            <Stack>
                <Header />
                <Stack sx={styles.mainContentContainer}>
                    <MainTitle content="Providers market" />
                    <Link to={"/dashboard/providers/add"}>  
                        <Button 
                            variant="contained" 
                            sx={styles.btn} 
                            onClick={handleAddProviderClick} 
                            
                            >              
                                <AddIcon />
                                Add a provider
                        </Button>
                    </Link>
                    <DataTable rows={providers} cols={columns} />
                    <CustomisableModal datas={modalDatas} open={modalOpened} setOpen={setModalOpened}  onActionCanceled={()=>{}} onActionconfirmed={modalAction == "subscribe" ? subscribeToProvider : unsubscribeToProvider} />
                </Stack>
            </Stack>
        </Stack>
    )
}


export default ProvidersMarketPage;