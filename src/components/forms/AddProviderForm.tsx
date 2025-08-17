import { Button, FormControl, FormLabel , MenuItem, Select, Stack, TextField, Typography } from "@mui/material";
import { useState, type FormEvent } from "react";
import SaveIcon from '@mui/icons-material/Save';
import type {CustomResponse, ProviderPlatForm } from "../../helpers/types";
import axios, { AxiosError, type AxiosResponse } from "axios";
import { baseBackendUrl, endpointProviderAdd } from "../../helpers/common";

const AddProviderForm = ( {onSubmitSuceeded=()=>{}, onSubmitNotSucceed=()=>{}}: {
    onSubmitSuceeded?: (customResponse: CustomResponse)=>void
    onSubmitNotSucceed?: (customResponse: CustomResponse)=>void
} )=>{

    const [platform, setPlatform] = useState<ProviderPlatForm>('telegram');
    const [platformName, setPlatformName] = useState<string>("");
    const [apiId, setApiId] = useState<string>("");
    const [apiHash, setApiHash] = useState<string>("");
    const [providerVisibility, setProviderVisibility] = useState<"public" | "private">("public");

    const [isSubmiting, setIsSubmitting] = useState<boolean>(false);

    const handleValueChange = (value:any, setter: React.SetStateAction<any>)=>{
        setter(value);
    }

    const handleSubmit = (e:FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        setIsSubmitting(true);
        axios.post(baseBackendUrl + endpointProviderAdd, {
            platform: platform,
            platformName: platformName,
            visibility: providerVisibility,
            apiId: apiId,
            apiHash: apiHash
        })
        .then((value: AxiosResponse<CustomResponse>)=>{
            onSubmitSuceeded(value.data);
        })
        .catch((reason: AxiosError<CustomResponse>)=>{
            reason.response?.data && onSubmitNotSucceed(reason.response.data);
        })
        .finally(()=>{
            setIsSubmitting(false);
        })
        console.log("sumited form - end of process");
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
            textAlign: "left"
        }
    }

    return (
        <>
        <form style={styles.formContainer} onSubmit={handleSubmit} >
            <Stack spacing={2} >
                <FormControl disabled={true}>
                    <FormLabel sx={styles.label} >Select your plateform</FormLabel>
                    <Select

                        id="demo-simple-select"
                        value={platform}
                        variant="outlined"
                        onChange={(e)=>handleValueChange(e.target.value, setPlatform)}
                    >
                        <MenuItem value={"telegram"}>Telegram</MenuItem>
                        <MenuItem value={"instagram"}>Instagram</MenuItem>
                    </Select>
                </FormControl>                
                <FormControl>
                    <FormLabel sx={styles.label} >
                        Set the visibility of your provider</FormLabel>
                    <Select

                        id="demo-simple-select"
                        value={providerVisibility}
                        variant="outlined"
                        onChange={(e)=>handleValueChange(e.target.value, setProviderVisibility)}
                    >
                        <MenuItem value={"public"} sx={{display: 'flex', flexDirection: 'column'}} >
                            <Stack alignItems={'center'} width={'100%'}>
                                <Typography>Public</Typography>
                                <small>Others could use signals provided</small> 
                            </Stack>
                        </MenuItem>
                        <MenuItem value={"private"} sx={{display: 'flex', flexDirection: 'column'}} >
                            <Stack alignItems={'center'} width={'100%'}>
                                <Typography>Private</Typography>
                                <small>Only you can use signals provided</small> 
                            </Stack>
                        </MenuItem>
                    </Select>
                </FormControl>
                <FormControl>
                    <FormLabel sx={styles.label} >Enter a custom platform name</FormLabel>
                    <TextField  autoFocus type="text" required={true} value={platformName} onChange={(e)=>handleValueChange(e.target.value, setPlatformName)} placeholder={"exple: 'My "+platform+" for signals providing'"} />
                </FormControl>

                {
                    platform == "telegram" &&
                    <>
                        <FormControl>
                            <FormLabel sx={styles.label} >Enter the api_id</FormLabel>
                            <TextField  autoFocus type="text" required={true} value={apiId} onChange={(e)=>handleValueChange(e.target.value, setApiId)} placeholder={"exple: 'My "+platform+" for signals providing'"} />
                        </FormControl>
                        <FormControl>
                            <FormLabel sx={styles.label} >Enter the api hash</FormLabel>
                            <TextField  autoFocus type="text" required={true} value={apiHash} onChange={(e)=>handleValueChange(e.target.value, setApiHash)} placeholder={"exple: 'My "+platform+" for signals providing'"} />
                        </FormControl>
                    </>
                }


                <Button loading={isSubmiting} sx={styles.btn} type="submit" variant="contained" >
                    <SaveIcon />
                    Save 
                </Button>
            </Stack>
        </form>
        </>
    );
}

export default AddProviderForm;