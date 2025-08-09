import {useState } from "react";
import type { CustomNotifType, CustomResponse } from "../helpers/types";
import { Box, List, ListItem, ListItemText, Stack, Typography } from "@mui/material";
import SideBar from "../layouts/SideBar";
import Header from "../layouts/auth/Header";
import MainTitle from "../components/MainTitle";
import AddProviderForm from "../components/forms/AddProviderForm";
import CreateSessionForm from "../components/modals/CreateSessionForm";
import { StatusCode } from "../helpers/StatusCode";
import Notification from "../components/Notification";
import { useNavigate, type NavigateFunction } from "react-router-dom";


const AddproviderPage = ()=>{

    const navigate:NavigateFunction = useNavigate();

    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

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

    // executed after the provider has been sucessfully added 
    const onAddProviderSuccessed = (datas: CustomResponse)=>{
        console.log("saved");
        console.log(datas);
        setNotifDatas({
            content: "The provider "+ (datas.datas?.createdItem?.platformName || "") + " has been created !",
            notifType: "success",
            isDisplayed: true
        });
        setIsModalOpen(true); // displaying the create session form
    }


    // the the provider creation fails
    const onAddProviderFailed =(datas: CustomResponse)=>{
        console.log("saved");
        console.error(datas);

        setNotifDatas({
            content: "Error: " + datas.code.map(value=>StatusCode[value]).join('. ') ,
            notifType: "error",
            isDisplayed: true
        });
    }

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
        navigate("/dashboard/providers");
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
        <>
        <Stack direction={"row"}>
            <SideBar />
            <Stack>
                <Header />
                <Stack sx={styles.mainContentContainer}>
                    <MainTitle content="Add a provider" />
                    <Stack direction={"row"} marginTop={'4rem'} width={"fit-content"} spacing={15}>
                        <Box sx={{...styles.aside, marginInline: "auto", }}>
                            <Typography variant="h5" component={"h5"} sx={styles.textTitle} > Fill out this form to add a provider </Typography>
                            <AddProviderForm 
                                onSubmitSuceeded={onAddProviderSuccessed}
                                onSubmitNotSucceed={onAddProviderFailed} 
                                />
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
                onRequestFailed={onCreateSessionFailed}
                onRequestSucced={onCreateSessionSucceed}
                onActionCanceled={()=>{}}
            />
        </Stack>
        <Notification 
        content={notifDatas.content}
        notifType={notifDatas.notifType}
        isToastOpened={notifDatas.isDisplayed}
        setIsToastOpened={setIsToastOpened}
        />
        </>
    )
    
}

export default AddproviderPage;