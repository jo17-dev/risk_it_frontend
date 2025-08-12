import { Button, IconButton, Stack, Typography } from "@mui/material";
import SideBar from "../layouts/SideBar";
import Header from "../layouts/auth/Header";
import MainTitle from "../components/MainTitle";
import DataTable from "../components/DataTable";
import { type DataTableRef, type CustomResponse, type PaginationModel, type Provider } from "../helpers/types";
import { useRef, useState } from "react";
import type { GridColDef } from "@mui/x-data-grid/models/colDef";
import AddIcon from '@mui/icons-material/Add';
import DeleteSharpIcon from '@mui/icons-material/DeleteSharp';
import BorderColorOutlinedIcon from '@mui/icons-material/BorderColorOutlined';
import type { GridRowId } from "@mui/x-data-grid";
import CustomisableModal from "../components/modals/CustomisableModal";
import axios, { AxiosError, type AxiosResponse } from "axios";
import { baseBackendUrl, endpointProviderList } from "../helpers/common";
import { useNavigate, type NavigateFunction } from "react-router-dom";

const ProvidersPage = ()=>{

    const navigate: NavigateFunction = useNavigate();

    const [providers, setProviders] = useState<Provider[]>([]);

    const [modalDatas, setModalsData] = useState<string | number | any>(undefined); // datas that will be passed to confirm / cancel hanlder function in modal


    const [modalOpened, setModalOpened] = useState<boolean>(false); // modal opening state


    const dataTableRef = useRef<DataTableRef>(null);

    // const providersTableRef = useRef

    const deleteProvider = (id:string)=>{
        axios.delete(baseBackendUrl + endpointProviderList, {
            params: {
                providerId: id
            }
        })
        .then((value: AxiosResponse<CustomResponse>)=>{
            console.log("deleted sucess");
            console.log(value.data);
            dataTableRef.current?.refresh();
        })
        .catch((reason: AxiosError<CustomResponse>)=>{
            console.log("deleted failed");
            console.log(reason.response?.data);
        });

    }

    const fetchProviders = (paginationModel: PaginationModel)=>{

        return axios.get(baseBackendUrl + endpointProviderList, {
            params: {
                page: paginationModel.page,
                pageSize: paginationModel.pageSize
            }
        })
    }

    const handleDeleteItem = (id: GridRowId )=>{ // delete btn handler (in the page)
        console.log("trying to delete item ", id);
        setModalsData(id.toString());
        setModalOpened(true);
    }

    const handleEditItem = (id: GridRowId)=>{ // edit but handleer (in the page)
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
            field: "status",
            headerName: "status",
            minWidth:100,
            flex: 1,
            align: 'center',
            headerAlign: 'center',
            renderCell: (params)=>{
                return <Typography 
                    padding={'1rem'} 
                    fontSize={'small'} 
                    color={params.row.status =='connected' ? 'success' : 'error'} >
                    {params.row.status} 
                    </Typography>
            }
        },
        {
            field: "createdAt",
            headerName: "Created At",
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

    const handleNewProvider = ()=>{
        navigate("/dashboard/providers/add");
    }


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
                    <MainTitle content="My providers" />
                    <Button 
                        variant="contained" 
                        sx={styles.btn} 
                        onClick={handleNewProvider} 
                        
                        >
                            <AddIcon />
                            New
                        </Button>
                    <DataTable fetchRows={fetchProviders} rows={providers} cols={columns} ref={dataTableRef} />
                    <CustomisableModal datas={modalDatas} open={modalOpened} setOpen={setModalOpened}  onActionCanceled={()=>{}} onActionconfirmed={deleteProvider} />
                </Stack>
            </Stack>
        </Stack>
    )
}


export default ProvidersPage;