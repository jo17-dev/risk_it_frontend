import { Alert, Box, Button, Divider, IconButton, Stack, Table, TableBody, TableCell, TableRow, Typography} from "@mui/material";
import SideBar from "../layouts/SideBar";
import Header from "../layouts/auth/Header";
import MainTitle from "../components/MainTitle";
import { grey } from "@mui/material/colors";
import { UserAuthContext } from "../contexts/UserAuthContext";
import { useContext, useEffect, useState } from "react";
import ModeEditRoundedIcon from '@mui/icons-material/ModeEditRounded';
import { Link, useNavigate, type NavigateFunction } from "react-router-dom";
import { pricingPlans } from "../mocks/pricing.mock";
import CustomisableModal from "../components/modals/CustomisableModal";
import Snackbar from '@mui/material/Snackbar';
import CustomEditableTableRow from "../components/CustomEditableTableRow";
import authCheck from "../helpers/authCheck";

const MyAccountPage = ()=>{


    const {user, setUser} = useContext(UserAuthContext);
    const [modalOpen, setModalOpen] = useState<boolean>(false);
    const [isToastOpened, setIsToastOpen] = useState<boolean>(false);

    const navigate:NavigateFunction = useNavigate();
    const [insights, setInsights] = useState({
        percentageAmmountPerTrade: 10,
        activeProvidersNber: 2,
        totalProvidersNber: 3,
        personalProvidersNber: 1,
        activeTradersAgentNumber: 1,
        totalTradersAgentNumber: 1,
        totalAmmountTraded: 110.46,
        totalBenefice: 34.4,
        usageItem: " 4 months (52 weeks)",
        // ************************************** VAS FALLOIR REFACTORISER POUR AVOIR CURENTPLAN GLOBALEMENT AFIN DE L'UTILISER
        currentPlan: pricingPlans.find((value)=>{
            if(value.isCurrentPlan == true){
                return value;
            }
        }) || undefined
    });

    const handlechangePassword = ()=>{
        console.log("tryng to change password");
        setModalOpen(true);
    }
    const handleToastClose = ()=>{
        setIsToastOpen(false);
    }

    const changePassword = ()=>{
        setIsToastOpen(true);
        console.log("changing password");
    }

    const changeFullName=(newData:string)=>{
        console.log("changin username");
        console.log("new data::: ", newData);

        if(user){
            setUser({
                ...user,
                fullName: newData
            });
        }
    }

    const changeEmail=()=>{
        console.log("changin username");
    }

    const changerPercentageOfAmmountPerTrade = ()=>{
        console.log("changing % of ammount per trades");
    }

    useEffect(()=>{
        const user = authCheck();
        user ? setUser(user) : navigate("/log-in");
        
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
            maxWidth: "30rem",
            width: "100%",
        },
        tableCell: {
            border: 'none'
        }
    }

    return(
        <>
        <Stack direction={"row"}>
            <SideBar />
            <Stack>
                <Header />
                <Stack sx={styles.mainContentContainer} >
                    <MainTitle content="My profile" />
                    <Stack direction={'row'} sx={styles.splitter} divider={<Divider orientation="vertical" flexItem />} >
                        <Stack style={styles.formContainer} spacing={2} >
                            <Table>
                                <TableBody >
                                    <CustomEditableTableRow
                                        cellStyle={styles.tableCell}
                                        dataCellContent= {user?.email || "Not found"}
                                        titleCellContent="Email"
                                        onSaveDatas={changeEmail}
                                    />
                                    <CustomEditableTableRow
                                        cellStyle={styles.tableCell}
                                        dataCellContent= {user?.fullName || "Not found"}
                                        titleCellContent="Full name"
                                        onSaveDatas={changeFullName}
                                    />
                                    <TableRow >
                                        <TableCell sx={styles.tableCell} > Joined at </TableCell>
                                        <TableCell sx={styles.tableCell} > {user?.createdAt.toLocaleDateString()} </TableCell>
                                        <TableCell sx={styles.tableCell} ></TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell sx={styles.tableCell} > Last updated at </TableCell>
                                        <TableCell sx={styles.tableCell} > {user?.createdAt == user?.updatedAt ? "Never" : user?.updatedAt.toLocaleDateString() } </TableCell>
                                        <TableCell sx={styles.tableCell} ></TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell colSpan={2} sx={styles.tableCell} > <Button variant="contained" onClick={handlechangePassword} sx={{textTransform: 'none'}} > Change my password </Button> </TableCell>
                                        <TableCell sx={styles.tableCell} ></TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                            <Typography> Need a specific feature ?  just <Link to={'/dashboard/contact'}>contact us!</Link> we don't bite {';)' }</Typography>
                        </Stack>
                        <Box>
                            <Table>
                                <TableBody>
                                    <CustomEditableTableRow
                                        cellStyle={styles.tableCell}
                                        dataCellContent= {insights?.percentageAmmountPerTrade || "Not found"}
                                        titleCellContent="% of ammount per trade"
                                        onSaveDatas={changerPercentageOfAmmountPerTrade}
                                    />
                                    <TableRow>
                                        <TableCell sx={styles.tableCell} > My Current plan </TableCell>
                                        <TableCell sx={styles.tableCell} >
                                            <Typography color="primary" fontWeight={"bold"}  variant="h6" >{insights.currentPlan?.name }</Typography> 
                                        </TableCell>
                                        <TableCell sx={styles.tableCell} >
                                            <Link to={'/dashboard/pricing'}>
                                                <IconButton> 
                                                    <ModeEditRoundedIcon color="primary" titleAccess="Edit my plan" /> 
                                                </IconButton>
                                            </Link>
                                        </TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell sx={styles.tableCell} > Total Ammount traded: </TableCell>
                                        <TableCell sx={styles.tableCell} > {insights.totalAmmountTraded} $ </TableCell>
                                        <TableCell sx={styles.tableCell} ></TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell sx={styles.tableCell} > Total Benefits/ Losses </TableCell>
                                        <TableCell sx={styles.tableCell} >
                                            {
                                                insights.totalBenefice >= 0 ?
                                                <Typography color="success" > + {insights.totalBenefice}</Typography> :
                                                <Typography color="error" > - {insights.totalBenefice}</Typography> 
                                            }
                                            </TableCell>
                                        <TableCell sx={styles.tableCell} > </TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell sx={styles.tableCell} > Current providers </TableCell>
                                        <TableCell sx={styles.tableCell} >
                                            <Typography 
                                             component={'span'} 
                                             color="success" 
                                            >
                                                {insights.totalProvidersNber}
                                                </Typography> ( {insights.activeProvidersNber} active, {insights.personalProvidersNber} owned) 
                                            </TableCell>
                                        <TableCell sx={styles.tableCell} ></TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell sx={styles.tableCell} > Traders agents </TableCell>
                                        <TableCell sx={styles.tableCell} > {insights.totalTradersAgentNumber} ( {insights.activeTradersAgentNumber} active ) </TableCell>
                                        <TableCell sx={styles.tableCell} ></TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </Box>
                    </Stack>
                </Stack>
            </Stack>
        </Stack>
        <Typography> Ok ok </Typography>
        <CustomisableModal 
         open={modalOpen} 
         datas={null}
         setOpen={setModalOpen}  
         onActionconfirmed={changePassword}
         onActionCanceled={()=>{}}
        />
        <Snackbar 
        sx={{marginTop: '4rem'}}
         open={isToastOpened}
         autoHideDuration={5000}
         color="success"
         anchorOrigin={{vertical: 'top', horizontal: 'right'}}
         onClose={handleToastClose}
        >
            <Alert
                onClose={handleToastClose}
                severity="success"
                variant="filled"
                sx={{ width: '100%' }}
            >
                <Typography>
                    An email has been sent to your 
                    email Address for instructions to update password
                </Typography>
            </Alert>
        </Snackbar>
        </>
    )
}


export default MyAccountPage;