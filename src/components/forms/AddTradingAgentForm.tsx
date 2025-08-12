import { Button, FormControl, FormLabel , IconButton, MenuItem, Select, Stack, TextField, Typography } from "@mui/material";
import { useState, type FormEvent } from "react";
import SaveIcon from '@mui/icons-material/Save';
import type {TraderAgentPlatform } from "../../helpers/types";
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import ShowOffModal from "../modals/ShowOffModal";
import { video_tutoHowToCreateKucoinApi } from "../../helpers/common";

const AddTradingAgentForm = ( {onSubmit}: {
    onSubmit: (
        datas :object
    )=>void
} )=>{


    // loadng state
    const [loading, setLoading] = useState<boolean>(false);

    const [isSessionShowOffOpen, setIsSessionShowOffOpen] = useState<boolean>(false);

    const [platform, setPlatform] = useState<TraderAgentPlatform>("kucoin"); // the native platform of the trader agent
    const [platformName, setPlatformName] = useState<string>(""); // custom name of the platform
    const [apiPublicKey, setApiPublicKey] = useState<string | undefined>(""); // api public key
    const [apiPrivateKey, setApiPrivateKey] = useState<string | undefined>(""); // api private key
    const [apiPassphraseKey, setApiPassphraseKey] = useState<string | undefined>(""); // api private key

    const handleValueChange = (value:any, setter: React.SetStateAction<any>)=>{
        setter(value);
    }

    const handleSubmit = (e:FormEvent<HTMLFormElement>)=>{
        e.preventDefault();

        setLoading(true);

        if(platform == "kucoin"){
            onSubmit({
                platform: platform,
                name: platformName,
                publicKey: apiPublicKey,
                privateKey: apiPrivateKey,
                passphrase: apiPassphraseKey
            });

            setLoading(false);
        }else{
            console.warn("platform not avliable");
        }
        
        console.log("submited form");
    }

    // when we click on the "help logo/ button"
    const handleHelperClick = ()=>{
        setIsSessionShowOffOpen(true);
    }


    const styles = {
        formContainer: {
            minWidth: "20rem",
            maxWidth: "30rem",
            marginTop: "2rem"
        },
        btn:{
            width: "fit-content",
            marginLeft: "auto",
            martinRight: "0"
        },
        label: {
            textAlign: "left",

            display: 'flex',
            flexDirection: 'row',
            aligntItems: 'center'
        },
        helpIcons: {
            marginLeft: '0.5rem',
            padding: 0
        },        
        helperContentWrapper: {
            maxWidth: '80%',
            maxHeight: '90%',
            width: '80vw',
            height: '80vh',
            backgroundColor: "background.default",
            marginInline: "auto",
            padding: '0.5rem',
            borderRadius: '0.2rem',
            marginTop: "2vh",
        },
    }

    return (
        <>
        <form style={styles.formContainer} onSubmit={handleSubmit} >
            <Stack spacing={2} >            
                <FormControl>
                    <FormLabel sx={styles.label} >
                        Select your platform</FormLabel>
                    <Select
                        value={platform}
                        variant="outlined"
                        onChange={(e)=>handleValueChange(e.target.value, setPlatform)}
                    >
                        <MenuItem value={"kucoin"}>
                            Kucoin
                        </MenuItem>
                        <MenuItem value={"binance"}>
                            Binance
                        </MenuItem>
                    </Select>
                </FormControl>
                <FormControl>
                    <FormLabel sx={styles.label} >Enter a custom platform name</FormLabel>
                    <TextField  autoFocus type="text" required={true} value={platformName} onChange={(e)=>handleValueChange(e.target.value, setPlatformName)} placeholder={"exple: 'My "+platform+" for signals trading'"} />
                </FormControl>
                {
                    platform == "kucoin" &&
                    <>
                        <FormControl>
                            <FormLabel sx={styles.label} >
                                <Typography>Paste the api public key</Typography>  
                                <IconButton onClick={handleHelperClick} sx={styles.helpIcons} > <HelpOutlineIcon /> </IconButton>
                            </FormLabel>
                            <TextField  autoFocus type="text" required={true} value={apiPublicKey} onChange={(e)=>handleValueChange(e.target.value, setApiPublicKey)} placeholder={""} />
                        </FormControl>

                        <FormControl>
                            <FormLabel sx={styles.label} >
                                Paste the api private key
                                <IconButton onClick={handleHelperClick} sx={styles.helpIcons} > <HelpOutlineIcon /> </IconButton>
                                </FormLabel>
                            <TextField  autoFocus type="text" required={true} value={apiPrivateKey} onChange={(e)=>handleValueChange(e.target.value, setApiPrivateKey)} placeholder={""} />
                        </FormControl>

                        <FormControl>
                            <FormLabel sx={styles.label} >
                                Enter the passphrase
                                <IconButton onClick={handleHelperClick} sx={styles.helpIcons} > <HelpOutlineIcon /> </IconButton>
                            </FormLabel>
                            <TextField  autoFocus type="text" required={true} value={apiPassphraseKey} onChange={(e)=>handleValueChange(e.target.value, setApiPassphraseKey)} placeholder={"123456"} />
                        </FormControl>
                    </>
                }



                <Button loading={loading} sx={styles.btn} type="submit" variant="contained" >
                    <SaveIcon />
                    Save 
                </Button>
            </Stack>
        </form>
        <ShowOffModal 
            open={isSessionShowOffOpen}
            setOpen={setIsSessionShowOffOpen}
        >
            <Stack sx={styles.helperContentWrapper} spacing={1} >
                <Typography textAlign={'center'}> This is how to get the api stuff from kucoin ! MAKE SURE NOT TO CHECK "Widrawals" AUTHORISATION ! </Typography>
                <video
                    autoPlay
                    controls
                    style={{width: 'auto', height: '90%'}}
                >
                    <source src={video_tutoHowToCreateKucoinApi} />

                </video>
            </Stack>
        </ShowOffModal>
        </>
    );
}

export default AddTradingAgentForm;