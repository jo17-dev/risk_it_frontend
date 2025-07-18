import {Box, Button, FormControl, FormHelperText, Stack, TextField, Typography, useTheme} from "@mui/material";
import Header from "../layouts/auth/Header";
import SideBar from "../layouts/SideBar";
import MainTitle from "../components/MainTitle";
import { useEffect, useState, type ChangeEvent } from "react";
import type { ChatMessage } from "../helpers/types";
import Message from "../components/Message";
import SendIcon from '@mui/icons-material/Send';

const LiveHelpPage = ()=>{

    const [messages, setMessages] = useState<ChatMessage[]>([]);

    const [message, setMessage] = useState<string>(""); // the new typed message
    const theme = useTheme();

    const [error, setError] = useState<string | null>(null);

    const handleMessageChange = (e:ChangeEvent<HTMLInputElement>)=>{
        setMessage(e.target.value)
    }

    const handleSendMessage =()=>{

        console.log("sending the new message")

        if(message != "" && message!=" "){
            // sending message request here
            setMessages((prev)=> [...prev, {
                content: message,
                sentAt: new Date(),
                owner: 'you'
            }]);

            setMessage("");

        }else{
            setError("The message must not be empty");
            setTimeout(() => {
                setError(null);
            }, 3000);
        }
    }

    useEffect(()=>{
        setMessages(()=>{
            const result:ChatMessage[] = [];

            for(let i=0; i< 6; i++){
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
        centerWidth: {
            width: '90%',
            marginInline: 'auto',
            maxWidth: 800,
        },
        messagesContainer: {
            marginTop: '0.4rem',
            maxWidth: 800,
            width: '90%',
            marginInline: 'auto',
            padding: '1rem',
            overflowY: 'scroll',
            height: '73vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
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
                        <Stack sx={styles.centerWidth} direction={'row'} spacing={1} position={'sticky'} paddingTop={'0.2rem'} paddingBottom={'0.2rem'} alignItems={'flex-end'} justifyContent={'space-between'}>
                            <FormControl fullWidth error={error != null}>
                                {
                                    error != null && <FormHelperText> {error} </FormHelperText>
                                }
                                <TextField 
                                error={error != null}
                                fullWidth
                                type="text"
                                placeholder="Your message goes here" 
                                value={message}
                                onChange={handleMessageChange}
                                />

                            </FormControl>
                            <Button onClick={handleSendMessage} variant="contained">
                                Send
                                <SendIcon sx={{marginLeft: '0.2rem'}} />
                            </Button>
                        </Stack>
                </Stack>
            </Stack>
        </Stack>
    )
}

export default LiveHelpPage;