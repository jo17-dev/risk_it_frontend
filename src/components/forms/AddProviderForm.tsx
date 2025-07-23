import { Button, FormControl, FormLabel , MenuItem, Select, Stack, TextField, Typography } from "@mui/material";
import { useState, type FormEvent } from "react";
import SaveIcon from '@mui/icons-material/Save';
import type { ProviderPlatForm } from "../../helpers/types";

const AddProviderForm = ( {onSubmit}: {
    onSubmit: (
        {platform, platformName, providerVisibility}:
        {
            platform:ProviderPlatForm,
            platformName:string,
            providerVisibility: string
        }
    )=>void
} )=>{

    const [platform, setPlatform] = useState<ProviderPlatForm>('telegram');
    const [platformName, setPlatformName] = useState<string>("");
    const [providerVisibility, setProviderVisibility] = useState<"public" | "private">("public");

    const handleValueChange = (value:any, setter: React.SetStateAction<any>)=>{
        setter(value);
    }

    const handleSubmit = (e:FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        
        onSubmit({
            platform: platform,
            platformName: platformName,
            providerVisibility: providerVisibility
        });
        console.log("sumited form");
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


                <Button sx={styles.btn} type="submit" variant="contained" >
                    <SaveIcon />
                    Save 
                </Button>
            </Stack>
        </form>
    );
}

export default AddProviderForm;