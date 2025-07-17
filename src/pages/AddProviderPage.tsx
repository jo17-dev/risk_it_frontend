import {useState } from "react";
import type { ProviderPlatForm } from "../helpers/types";
import { Box, List, ListItem, ListItemText, Stack, Typography } from "@mui/material";
import SideBar from "../layouts/SideBar";
import Header from "../layouts/auth/Header";
import MainTitle from "../components/MainTitle";
import AddProviderForm from "../components/forms/AddProviderForm";
import CreateSessionForm from "../components/modals/CreateSessionForm";

const CurrentTradesPage = ()=>{

    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);


    const onAddProviderSubmit = (
        {platform, platformName, providerVisibility}:
        {
            platform: ProviderPlatForm,
            platformName: string,
            providerVisibility: string
        }
    )=>{
        console.log("form - add provider submited ", platform, platformName, providerVisibility);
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
                    <MainTitle content="Add a provider" />
                    <Stack direction={"row"} marginTop={'4rem'} width={"fit-content"} spacing={15}>
                        <Box sx={{...styles.aside, marginInline: "auto", }}>
                            <Typography variant="h5" component={"h5"} sx={styles.textTitle} > Fill out this form to add a provider </Typography>
                            <AddProviderForm onSubmit={onAddProviderSubmit} />
                        </Box>
                        <Stack sx={styles.aside} component={"aside"}>
                            <Typography variant="h5" component={"h5"} sx={styles.textTitle} > Important Notes </Typography>
                            <List sx={styles.importantNotes}>
                                <ListItem>
                                    <ListItemText>
                                        This is a reminder.
                                        Adding a provider ( and create session) 
                                        gives us acess to all your messages in telegram.
                                    </ListItemText>
                                </ListItem>
                                <ListItem>
                                    <ListItemText>
                                        As we don't access to your messages unless you gives us the right
                                        by providing which chats will be used to get signals,
                                        we still recommend you to add a provider who's purpose is actually only for signals. 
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

export default CurrentTradesPage;