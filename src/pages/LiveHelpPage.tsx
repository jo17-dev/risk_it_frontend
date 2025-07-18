import {Box, Stack, Typography, useTheme} from "@mui/material";
import Header from "../layouts/auth/Header";
import SideBar from "../layouts/SideBar";
import MainTitle from "../components/MainTitle";
import { useEffect, useState } from "react";
import type { ChatMessage } from "../helpers/types";
import Message from "../components/Message";

const LiveHelpPage = ()=>{

    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const theme = useTheme();

    useEffect(()=>{
        setMessages(()=>{
            const result:ChatMessage[] = [];

            for(let i=0; i< 4; i++){
                result.push({
                    owner: i % 2 == 0  ? "you" : "Customer service",
                    sentAt: new Date(),
                    content: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nisi nihil nesciunt at eos enim cumque, corrupti totam necessitatibus aspernatur qui voluptas ratione temporibus optio minima asperiores facere perferendis fuga doloremque."
                });
            }
            return result;
        })
    }, []);

    
    const styles = {
        mainContentContainer: {
            width: "95%",
            marginInline: "auto"
        },
        messagesContainer: {
            marginTop: '4rem',
            maxWidth: 800,
            width: '90%',
            marginInline: 'auto',
            padding: '1rem'
        },
        alignRight: {
            marginLeft: 'auto',
            marginRight:0,
            background: theme.palette.primary.main
        },
        alignLeft: {
            marginRight: 'auto',
            marginLeft:0,
        }
    }
    return(
        <Stack direction={"row"}>
            <SideBar />
            <Stack>
                <Header />
                <Stack sx={styles.mainContentContainer} >
                    <MainTitle content="Live help" />
                    <Box sx={styles.messagesContainer} >
                        {
                            messages.map((message, index)=>{
                                const customDisposition = message.owner.toLowerCase() == "you" ? styles.alignRight : styles.alignLeft;
                                return <Message 
                                            style={{
                                                width: '70%',
                                                marginTop: '1rem',
                                                ...customDisposition
                                                
                                            }} 
                                            key={index} 
                                            message={message}
                                        />
                            })
                        }
                    </Box>
                </Stack>
            </Stack>
        </Stack>
    )
}

export default LiveHelpPage;