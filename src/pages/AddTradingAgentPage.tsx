import {useState } from "react";
import type {TraderAgentPlatform } from "../helpers/types";
import { Box, List, ListItem, ListItemText, Stack, Typography } from "@mui/material";
import SideBar from "../layouts/SideBar";
import Header from "../layouts/auth/Header";
import MainTitle from "../components/MainTitle";
import CreateSessionForm from "../components/modals/CreateSessionForm";
import AddTradingAgentForm from "../components/forms/AddTradingAgentForm";

const AddTradingAgentPage = ()=>{

    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);


    const onAddProviderSubmit = (
        {platform, platformName}:
        {
            platform: TraderAgentPlatform,
            platformName: string
        }
    )=>{
        console.log("form - add provider submited ", platform, platformName);
        setIsModalOpen(true);
    }


    const onAddSessionSubmit = (params:any)=>{
        console.log("form - creation session - submited ", params);
    }

    const styles = {
        mainContentContainer: {
            width: "95%",
            marginInline: "auto",
        },
        btn: {
            width: "fit-content"
        },
        ammountsTableDataItems: {
            alignmentBaseline: "central", 
            padding: '0.8rem',
            overflow: "ellipsis",
            whiteSpace: "nowrap",

        },
        aside: {
            textAlign: "center",
            width: "45%",
            marginInline: "auto"
        },
        textTitle: {
            textAlign: "center",
        },
        importantNotes: {
            marginInline: "auto",
        },
    }


        return (
        <Stack direction={"row"}>
            <SideBar />
            <Stack>
                <Header />
                <Stack sx={styles.mainContentContainer}>
                    <MainTitle content="Add a trader agent" />
                    <Stack direction={"row"} marginTop={'2.6rem'} width={"fit-content"} spacing={15}>
                        <Box sx={{...styles.aside, marginInline: "auto", }}>
                            <Typography variant="h5" component={"h5"} sx={styles.textTitle} > Fill out this form to add a trading agent </Typography>
                            <AddTradingAgentForm onSubmit={onAddProviderSubmit} />
                        </Box>
                        <Stack sx={styles.aside} component={"aside"}>
                            <Typography variant="h5" component={"h5"} sx={styles.textTitle} > Important Notes </Typography>
                            <List sx={styles.importantNotes}>
                                <ListItem>
                                    <ListItemText>
                                        This is a reminder.
                                        Adding a trader agent ( and create session) 
                                        gives us acess to a part of your exchange account in other to place trades. that inclues moving your
                                        own money.
                                    </ListItemText>
                                </ListItem>
                                <ListItem>
                                    <ListItemText>
                                        As we manage not to use the widrawal functionalities from our system
                                        by not implementing it,
                                        we still recommend you to give only required permissions ( buy & sell trades) AND NOT MORE from the native platform (kucoin, binance, etc..). 
                                        If possible you must not allow us to make any widrawal.
                                    </ListItemText>
                                </ListItem>
                                <ListItem>
                                    <ListItemText>
                                        By doing this, you will be more secured, even tought we are
                                        trying our best to keep your datas
                                        Ecrypted and safe !
                                    </ListItemText>
                                </ListItem>
                            </List>
                        </Stack>
                    </Stack>
                </Stack>
            </Stack>
            <CreateSessionForm 
                open={isModalOpen} 
                setOpen={setIsModalOpen}
                onSubmit={onAddSessionSubmit}
                onActionCanceled={()=>{}}
            />

        </Stack>
    )
    
}

export default AddTradingAgentPage;