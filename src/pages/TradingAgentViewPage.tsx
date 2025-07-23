import {Box, Button, Stack, Table, TableBody, TableCell, TableFooter, TableRow, Typography, useTheme} from "@mui/material";
import SideBar from "../layouts/SideBar";
import Header from "../layouts/auth/Header";
import MainTitle from "../components/MainTitle";
import { grey } from "@mui/material/colors";
import { useEffect, useState } from "react";
import type { TraderAgent } from "../helpers/types";
import CustomEditableTableRow from "../components/CustomEditableTableRow";

const TradingAgentViewPage = ()=>{

    const theme = useTheme();


    const [tradingAgent, setTradingAgent] = useState<TraderAgent | undefined>(undefined);

    useEffect(()=>{
        setTradingAgent(
            {
            id: "45",
            platform: "kucoin",
            name: "My kucoin supra API",
            createdAt: new Date(),
            updatedAt: new Date(),
            status: "connected",
            seed: {
                signalTradedNber: 567,
                connectedProvidersNber: 2
            }
            }
        )
    }, [])
    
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
                                        <TableCell sx={styles.tableCellStyle} >Name:</TableCell>
                                        <TableCell sx={styles.tableCellStyle} > {tradingAgent.name} </TableCell>
                                        <TableCell sx={styles.tableCellStyle} ></TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell sx={styles.tableCellStyle} >Satus:</TableCell>
                                        <TableCell sx={styles.tableCellStyle} >
                                            <Typography color={tradingAgent.status == "connected" ? "success" : "warning"} >
                                                {tradingAgent.status}
                                            </Typography>
                                        </TableCell>
                                        <TableCell sx={styles.tableCellStyle} > </TableCell>
                                    </TableRow>
                                    <CustomEditableTableRow 
                                      titleCellContent="Api public key"
                                      dataCellContent={"***************"}
                                      onSaveDatas={()=>{}}
                                      cellStyle={styles.tableCellStyle}
                                    />
                                    <CustomEditableTableRow 
                                      titleCellContent="Api private key"
                                      dataCellContent={"***************"}
                                      onSaveDatas={()=>{}}
                                      cellStyle={styles.tableCellStyle}
                                    />
                                    <CustomEditableTableRow 
                                      titleCellContent="Api passphrase key"
                                      dataCellContent={"***************"}
                                      onSaveDatas={()=>{}}
                                      cellStyle={styles.tableCellStyle}
                                    />
                                </TableBody>
                                <TableFooter>
                                    <TableRow>
                                        <TableCell sx={styles.dangerZoneHeading} > 
                                            <Typography color="error" component={'small'}  > Danger zone.. not reversible actions </Typography>
                                        </TableCell>
                                        <TableCell sx={styles.dangerZoneHeading}  colSpan={2}>
                                            <Button fullWidth color="error" variant="outlined">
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
    )
}


export default TradingAgentViewPage;