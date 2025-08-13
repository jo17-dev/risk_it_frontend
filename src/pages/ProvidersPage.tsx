import { Button, IconButton, Stack, Typography } from "@mui/material";
import SideBar from "../layouts/SideBar";
import Header from "../layouts/auth/Header";
import MainTitle from "../components/MainTitle";
import DataTable from "../components/DataTable";
import { type DataTableRef, type CustomResponse, type PaginationModel, type Provider, type CustomNotifType } from "../helpers/types";
import { useRef, useState } from "react";
import type { GridColDef } from "@mui/x-data-grid/models/colDef";
import AddIcon from '@mui/icons-material/Add';
import DeleteSharpIcon from '@mui/icons-material/DeleteSharp';
import type { GridRowId } from "@mui/x-data-grid";
import CustomisableModal from "../components/modals/CustomisableModal";
import axios, { AxiosError, type AxiosResponse } from "axios";
import { baseBackendUrl, endpointProviderList, endpointProviders } from "../helpers/common";
import { useNavigate, type NavigateFunction } from "react-router-dom";
import PowerSettingsNewIcon from '@mui/icons-material/PowerSettingsNew';
import { formateDate } from "../helpers/formateDate.ts";
import CreateSessionForm from "../components/modals/CreateSessionForm";
import { StatusCode } from "../helpers/StatusCode.ts";
import Notification from "../components/Notification";
import EditableField from "../components/EditableField.tsx";

const ProvidersPage = ()=>{

    const navigate: NavigateFunction = useNavigate();

    const [providers, setProviders] = useState<Provider[]>([]);

    const [modalDatas, setModalsData] = useState<string | number | any>(undefined); // datas that will be passed to confirm / cancel hanlder function in modal


    const [modalOpened, setModalOpened] = useState<boolean>(false); // warning modal opening state


    const [isSessionFormOpened, setIsSessionFormOpened] = useState<boolean>(false);


    // notifications datas manager
    const [notifDatas, setNotifDatas] = useState<
        {
            content: string, 
            notifType: CustomNotifType, 
            isDisplayed: boolean
        }>({
            content: "",
            notifType: "success",
            isDisplayed: false
        });
    
    // when the session creation failed at any time
    const onCreateSessionFailed = (datas: CustomResponse)=>{
            setNotifDatas({
            content: "Error: " + datas.code.map(value=>StatusCode[value]).join('. ') ,
            notifType: "error",
            isDisplayed: true
        });
    }

    // the the session creation suceed
    const onCreateSessionSucceed = (datas: CustomResponse)=>{
        setNotifDatas({
            content: "The session has been created !",
            notifType: "success",
            isDisplayed: true
        });
        dataTableRef.current?.refresh();
    }

    // when editiion is sucessfull
    const onGeneralEditSucceed = (datas: CustomResponse)=>{
        console.log("edit succeed");
        setNotifDatas({
            content: "Successfully updated",
            notifType: "success",
            isDisplayed: true
        });
        dataTableRef.current?.refresh();
    }
        const onGeneralEditFailed = (datas: CustomResponse)=>{
            setNotifDatas({
                content: "Sorry about that: " + datas.code.map(value=>StatusCode[value]).join('. ') ,
                notifType: "error",
                isDisplayed: true
            });
    }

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

    const handleCreateSession = (id: GridRowId)=>{ // edit but handleer (in the page)
        console.log("edit item wanted here ", id)
        setIsSessionFormOpened(true); // displaying the create session form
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

// edit Platform Name
    const editPlatformName = (body:object)=>{
        console.log("real final body", body);
        return axios.patch(baseBackendUrl + endpointProviders, {
            ...body
        });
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
            headerAlign: 'center',
            renderCell: (params)=>{
                return <EditableField 
                defautvalue={params.row.platformName}
                label="platformName"
                onFailed={onGeneralEditFailed}
                onSucceed={onGeneralEditSucceed}
                onSave={(datas)=>editPlatformName({...datas, id: params.row.id})}
                 />
            }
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
                return formateDate(row.createdAt)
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
                return formateDate(row?.createdAt)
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
                    <IconButton title={ params.row.status == "disconnected" ? "Make this provider live !" : "Disconnect this provider"} onClick={ ()=>{
                        handleCreateSession(id);
                    } }>
                        <PowerSettingsNewIcon color={params.row.status == "connected" ? "success" : "warning"} />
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
        <>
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
        <Notification 
            content={notifDatas.content}
            notifType={notifDatas.notifType}
            isToastOpened={notifDatas.isDisplayed}
            setIsToastOpened={setIsToastOpened}
        />
        <CreateSessionForm 
            open={isSessionFormOpened} 
            setOpen={setIsSessionFormOpened}
            onRequestFailed={onCreateSessionFailed}
            onRequestSucced={onCreateSessionSucceed}
            onActionCanceled={()=>{}}
        />
        </>
    )
}


export default ProvidersPage;