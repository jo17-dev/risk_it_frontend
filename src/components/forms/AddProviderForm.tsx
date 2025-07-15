import { Button, FormControl, FormLabel , MenuItem, Select, Stack, TextField } from "@mui/material";
import { useState, type FormEvent } from "react";
import SaveIcon from '@mui/icons-material/Save';
import type { ProviderPlatForm } from "../../helpers/types";

const AddProviderForm = ( {onSubmit}: {
    onSubmit: (
        {platform, platformName}:
        {
            platform:ProviderPlatForm,
            platformName:string
        }
    )=>void
} )=>{

    const [platform, setPlatform] = useState<ProviderPlatForm>('telegram');
    const [platformName, setPlatformName] = useState<string>("");

    const handleValueChange = (value:any, setter: React.SetStateAction<any>)=>{
        setter(value);
    }

    const handleSubmit = (e:FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        
        onSubmit({
            platform: platform,
            platformName: platformName 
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
                    <FormLabel sx={styles.label} >Enter a custom platform name</FormLabel>
                    <TextField  type="text" required={true} value={platformName} onChange={(e)=>handleValueChange(e.target.value, setPlatformName)} placeholder={"exple: 'My "+platform+" for signals providing'"} />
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