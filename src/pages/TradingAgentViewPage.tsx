import {Box, Button, Stack, Table, TableBody, TableCell, TableFooter, TableRow, Typography, useTheme} from "@mui/material";
import SideBar from "../layouts/SideBar";
import Header from "../layouts/auth/Header";
import MainTitle from "../components/MainTitle";
import { grey } from "@mui/material/colors";
import { useEffect, useState } from "react";
import type { CustomNotif, CustomResponse, TraderAgent } from "../helpers/types";
import CustomEditableTableRow from "../components/CustomEditableTableRow";
import {useNavigate, useParams, type NavigateFunction } from "react-router-dom";
import axios, { AxiosError, type AxiosResponse } from "axios";
import { baseBackendUrl, endpointTradingAgent } from "../helpers/common";
import Notification from "../components/Notification";
import { StatusCode } from "../helpers/StatusCode";
import CustomisableModal from "../components/modals/CustomisableModal";

const TradingAgentViewPage = ()=>{


    const params = useParams();

    const theme = useTheme();

    const navigate:NavigateFunction = useNavigate();

    const [modalOpened, setModalOpened] = useState<boolean>(false);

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

    const [tradingAgent, setTradingAgent] = useState<TraderAgent | undefined>(undefined);

    useEffect(()=>{

        const tradingAgentId = params.id;

        console.log("view trading agent no", tradingAgentId);

        if(tradingAgentId){

            axios.get(baseBackendUrl+ endpointTradingAgent + '/'+tradingAgentId, {
                params: {
                    id: tradingAgentId
                }
            })
            .then((value: AxiosResponse<CustomResponse>)=>{

                console.log("data received", value.data);
                setTradingAgent({
                    ...value.data.datas.item,
                    id: value.data.datas.item._id
                });
            })
            .catch((reason: AxiosError<CustomResponse>)=>{
                console.log("error: ", reason.response?.data);
                if(reason.status == 404){
                    navigate('/404');
                }else{
                    navigate('/500');
                }
            });
        }else{
            navigate('/404');
        }
    }, []);


    const updateTradingAgent = (body:object)=>{
        axios.patch(baseBackendUrl + endpointTradingAgent, {
            ...body,
            id: params.id,
            platform: tradingAgent?.platform
        })
        .then(()=>{
            
            setNotifDatas({
                content: "Successfully updated",
                notifType: "success",
                isDisplayed: true
            });

            try {
                setTradingAgent((prev)=>{

                    const result = {
                        ...prev,
                        ...body,
                        publicKey: undefined,
                        privateKey: undefined,
                        passphrase: undefined
                    } as TraderAgent;

                    return result;
                });
            } catch (error) {
                console.warn('lack of frontend fluency');   
            }
        })
        .catch((reason:AxiosError<CustomResponse>)=>{
            setNotifDatas({
                content: "Sorry about that: " + reason.response?.data.code.map(value=>StatusCode[value]).join('. ') ,
                notifType: "error",
                isDisplayed: true
            });
        })
    }

    const handleDeleteClick = ()=>{
        setModalOpened(true);
    }

    const deleteTradingAgent = ()=>{
        axios.delete(baseBackendUrl + endpointTradingAgent, {
            params: {
                id: tradingAgent?.id
            }
        })
        .then(()=>{

            navigate("/dashboard/trading_agents");

        })
        .catch((reason:AxiosError<CustomResponse>)=>{
            setNotifDatas({
                content: "Sorry about that: " + reason.response?.data.code.map(value=>StatusCode[value]).join('. ') ,
                notifType: "error",
                isDisplayed: true
            });
        })
    }
    
    const styles = {
        mainContentContainer: {
            width: "95%",
            marginInline: "auto"
        },
        timeText: {
            color: grey[600],
            textAlign: 'right'
        },
        splitter: {
            paddingTop: '4rem',
            justifyContent: 'space-around',
            width: '100%',
            maxWidth: 1200,
            marginInline: 'auto',
            flexWrap: 'wrap'
        },
        formContainer: {
            minWidth: "20rem",
            maxWidth: "35rem",
            width: "90%",
        },

        table: {
            border: "1px solid "+ grey[700],
            borderRadius: '0.4rem'
        },

        tableCellStyle: {
            borderBottom: 'none'
        },

        dangerZoneHeading: {
            borderTop: '1px dashed ' +theme.palette.error.main
        }
    }

    return(
        <>
        <Stack direction={"row"}>
            <SideBar />
            <Stack>
                <Header />
                <Stack sx={styles.mainContentContainer} >
                    <MainTitle content="View trading agent" />
                    <Stack direction={'row'} sx={styles.splitter} >
                        <Stack style={styles.formContainer} spacing={2}>
                        {
                            tradingAgent && 
                            <Box sx={styles.table}>                           
                            <Table >
                                <TableBody>                                    
                                    <TableRow>
                                        <TableCell sx={styles.tableCellStyle} >Native platform:</TableCell>
                                        <TableCell sx={styles.tableCellStyle} >
                                            {tradingAgent.platform}
                                        </TableCell>
                                        <TableCell sx={styles.tableCellStyle} > </TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell sx={styles.tableCellStyle} >Status:</TableCell>
                                        <TableCell sx={styles.tableCellStyle} >
                                            <Typography color={tradingAgent.status == "connected" ? "success" : "warning"} >
                                                {tradingAgent.status}
                                            </Typography>
                                        </TableCell>
                                        <TableCell sx={styles.tableCellStyle} > </TableCell>
                                    </TableRow>
                                    <CustomEditableTableRow
                                        titleCellContent="Name"
                                        dataCellContent={tradingAgent.name}
                                        onSaveDatas={
                                            (datas)=>updateTradingAgent({name: datas})
                                        }
                                        cellStyle={styles.tableCellStyle}
                                    />
                                    <CustomEditableTableRow 
                                      titleCellContent="Api public key"
                                      dataCellContent={"***************"}
                                        onSaveDatas={
                                            (datas)=>updateTradingAgent({publicKey: datas})
                                        }
                                      cellStyle={styles.tableCellStyle}
                                    />
                                    <CustomEditableTableRow 
                                      titleCellContent="Api private key"
                                      dataCellContent={"***************"}
                                        onSaveDatas={
                                            (datas)=>updateTradingAgent({privateKey: datas})
                                        }
                                      cellStyle={styles.tableCellStyle}
                                    />
                                    <CustomEditableTableRow 
                                      titleCellContent="Api passphrase key"
                                      dataCellContent={"***************"}
                                        onSaveDatas={
                                            (datas)=>updateTradingAgent({passphrase: datas})
                                        }
                                      cellStyle={styles.tableCellStyle}
                                    />
                                </TableBody>
                                <TableFooter>
                                    <TableRow>
                                        <TableCell sx={styles.dangerZoneHeading} > 
                                            <Typography color="error" component={'small'}  > Danger zone.. not reversible actions </Typography>
                                        </TableCell>
                                        <TableCell sx={styles.dangerZoneHeading}  colSpan={2}>
                                            <Button onClick={handleDeleteClick} fullWidth color="error" variant="outlined">
                                                Delete this
                                            </Button>
                                        </TableCell>
                                    </TableRow>

                                </TableFooter>
                            </Table>
                            </Box>
                        }
                        {
                            !tradingAgent && 

                            <Typography color="warning" textAlign={'center'} component={'h3'} variant="h3"  > Nothing to display </Typography>
                        }
                        </Stack>
                    </Stack>
                </Stack>
            </Stack>
        </Stack>
        <CustomisableModal 
        datas={{}} // nothing mann 
        open={modalOpened} 
        setOpen={setModalOpened}  
        onActionCanceled={()=>{}} 
        onActionconfirmed={deleteTradingAgent} 
        />
        <Notification 
            content={notifDatas.content}
            notifType={notifDatas.notifType}
            isToastOpened={notifDatas.isDisplayed}
            setIsToastOpened={setIsToastOpened}
        />
        </>
    );
}


export default TradingAgentViewPage;