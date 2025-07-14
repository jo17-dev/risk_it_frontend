import { Button, IconButton, Stack } from "@mui/material";
import SideBar from "../layouts/SideBar";
import Header from "../layouts/auth/Header";
import MainTitle from "../components/MainTitle";
import DataTable from "../components/DataTable";
import type { Provider } from "../helpers/types";
import { useEffect, useState } from "react";
import type { GridColDef } from "@mui/x-data-grid/models/colDef";
import AddIcon from '@mui/icons-material/Add';
import DeleteSharpIcon from '@mui/icons-material/DeleteSharp';
import BorderColorOutlinedIcon from '@mui/icons-material/BorderColorOutlined';
import type { GridRowId } from "@mui/x-data-grid";
import CustomisableModal from "../components/CustomisableModal";

const ProvidersPage = ()=>{

    const [providers, setProviders] = useState<Provider[]>([]);

    const [actionvalidated, setActionValidated] = useState<boolean | undefined>(undefined); // action that user has choosen on the modal ( yes or no)
    const [modalDatas, setModalsData] = useState<string | number | any>(undefined);


    const [modalOpened, setModalOpened] = useState<boolean>(false); // modal opening state

    const deleteProvider = (id:string)=>{
        setProviders(()=>{
            return providers.filter(
                (value)=> value.id != id
            )
        })
    }

    const handleDeleteItem = (id: GridRowId )=>{
        console.log("trying to delete item ", id);
        setModalsData(id.toString());
        setModalOpened(true);
    }

    const handleEditItem = (id: GridRowId)=>{
        console.log("edit item wanted here ", id)
    }

    


    const columns: GridColDef<Provider>[] = [
        {
            field: "id",
            headerName: "ID",
            width: 100
        },
        {
            field: "platformName",
            headerName: "Platform name",
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center'
        },
        {
            field: "createdAt",
            headerName: "Created At",
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center',
        },
        {
            field: "updatedAt",
            headerName: "Updated At",
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center',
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

                return <>
                    <IconButton title="Edit this provider" onClick={ ()=>{
                        handleEditItem(id)
                    } }>
                        <BorderColorOutlinedIcon color="primary" />
                    </IconButton>
                    <IconButton title="Delete this provider" onClick={()=>{
                        handleDeleteItem(params.id)
                    }} >
                        <DeleteSharpIcon color="error" />
                    </IconButton>
                </>
            }

        }
    ];

    const handleAddALine = ()=>{
        setProviders([
            {
                id: ("56").toString(),
                platformName: "telegram",
                createdAt: new Date(),
                updatedAt: new Date()
            },
            ...providers
        ])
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
                            createdAt: new Date(),
                            updatedAt: new Date()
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
                    <MainTitle content="My providers list" />
                    <Button 
                        variant="contained" 
                        sx={styles.btn} 
                        onClick={handleAddALine} 
                        
                        >
                            <AddIcon />
                            New
                        </Button>
                    <DataTable rows={providers} cols={columns} />
                    <CustomisableModal datas={modalDatas} open={modalOpened} setOpen={setModalOpened}  onActionCanceled={()=>{}} onActionconfirmed={deleteProvider} />
                </Stack>
            </Stack>
        </Stack>
    )
}


export default ProvidersPage;