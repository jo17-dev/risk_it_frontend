import { Box, Button, IconButton, Stack, Table, TableBody, TableCell, TableRow, Typography} from "@mui/material";
import SideBar from "../layouts/SideBar";
import Header from "../layouts/auth/Header";
import MainTitle from "../components/MainTitle";
import { grey } from "@mui/material/colors";
import { UserAuthContext } from "../contexts/UserAuthContext";
import { useContext, useEffect, useState } from "react";
import ModeEditRoundedIcon from '@mui/icons-material/ModeEditRounded';
import { Link } from "react-router-dom";

const MyAccountPage = ()=>{


    const {user, setUser} = useContext(UserAuthContext);
    const [insights] = useState({
        percentageAmmountPerTrade: 10,
        activeProvidersNber: 2,
        totalProvidersNber: 3,
        activeTradersAgentNumber: 1,
        totalAmmountTraded: 110.46,
        TotalBenefice: 34.4,
        usageItem: " 4months (52 weeks)",
        // ************************************** VAS FALLOIR REFACTORISER POUR AVOIR CURENTPLAN GLOBALEMENT AFIN DE L'UTILISER
        // currentPlan: pricingPlans.find((value)=>{
        //     if(value.name == c)
        // })
    });

    useEffect(()=>{
        const date = new Date();
        setUser({
            id: '45',
            fullName: "Joel bertrand Tsafack",
            email: "joeltsafack1@gmail.com",
            createdAt: date,
            updatedAt: date
        })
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
    }

    return(
        <Stack direction={"row"}>
            <SideBar />
            <Stack>
                <Header />
                <Stack sx={styles.mainContentContainer} >
                    <MainTitle content="My profile" />
                    <Stack direction={'row'} sx={styles.splitter} >
                        <Stack style={styles.formContainer} spacing={2}>
                            <Table>
                                <TableBody>
                                    <TableRow>
                                        <TableCell> Email </TableCell>
                                        <TableCell> {user?.email} </TableCell>
                                        <TableCell> <IconButton> <ModeEditRoundedIcon color="primary" titleAccess="Edit my Email" /> </IconButton> </TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell> Full name </TableCell>
                                        <TableCell> {user?.fullName} </TableCell>
                                        <TableCell> <IconButton> <ModeEditRoundedIcon color="primary" titleAccess="Edit my full name" /> </IconButton> </TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell> Joined at </TableCell>
                                        <TableCell> {user?.createdAt.toLocaleDateString()} </TableCell>
                                        <TableCell></TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell> Last updated at </TableCell>
                                        <TableCell> {user?.createdAt == user?.updatedAt ? "Never" : user?.updatedAt.toLocaleDateString() } </TableCell>
                                        <TableCell></TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell> <Button variant="contained" sx={{textTransform: 'none'}} > Change my password </Button> </TableCell>
                                        <TableCell></TableCell>
                                        <TableCell></TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                            <Typography> Need a specific feature ?  just <Link to={'/dashboard/contact'}>contact us!</Link> we don't bite {';)' }</Typography>
                        </Stack>
                        <Box>
                            <Table>
                                <TableBody>
                                    <TableRow>
                                        <TableCell> % of ammount per trade </TableCell>
                                        <TableCell> {user?.email} </TableCell>
                                        <TableCell> <IconButton> <ModeEditRoundedIcon color="primary" titleAccess="Edit my Email" /> </IconButton> </TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell> Full name </TableCell>
                                        <TableCell> {user?.fullName} </TableCell>
                                        <TableCell> <IconButton> <ModeEditRoundedIcon color="primary" titleAccess="Edit my full name" /> </IconButton> </TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell> Joined at </TableCell>
                                        <TableCell> {user?.createdAt.toLocaleDateString()} </TableCell>
                                        <TableCell></TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell> Last updated at </TableCell>
                                        <TableCell> {user?.createdAt == user?.updatedAt ? "Never" : user?.updatedAt.toLocaleDateString() } </TableCell>
                                        <TableCell></TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </Box>
                    </Stack>
                </Stack>
            </Stack>
        </Stack>
    )
}


export default MyAccountPage;