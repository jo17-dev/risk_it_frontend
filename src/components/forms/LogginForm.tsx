import { Button, FormControl, IconButton, InputAdornment, OutlinedInput, Stack, TextField } from "@mui/material";
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useState, type FormEvent } from "react";

const LogginForm = ()=>{


    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPasswords, setshowPasswords] = useState(false);


    const handleValueChange = (newValue:string, setter:React.Dispatch<React.SetStateAction<string>>)=>{
        setter(newValue);
    }


    const handleSubmit = (e: FormEvent)=>{
        e.preventDefault();
        console.log("submission of the form");
    }


    const styles = {
        formContainer: {
            width: "100%",
            maxWidth: "300px",
            marginInline: "auto",
            marginTop: "4rem"
        }
    }

    return(
        <form method="post" style={styles.formContainer} onSubmit={handleSubmit}>
            <Stack spacing={2}>
                <TextField type="email" value={email} onChange={(e)=>handleValueChange(e.target.value, setEmail)} placeholder="Enter your email" />
                <FormControl>
                    <OutlinedInput
                    placeholder="Enter your password"
                    type={showPasswords ? "text" : "password"}
                    value={password}
                    onChange={(e)=>handleValueChange(e.target.value, setPassword)}
                    endAdornment={
                        <InputAdornment position="end">
                            <IconButton onClick={()=>{setshowPasswords(!showPasswords)}}
                            >
                                {showPasswords ? <VisibilityOff /> : <Visibility />} 

                            </IconButton>
                        </InputAdornment>
                    }
                    ></OutlinedInput>
                </FormControl>
                <Button type="submit" variant="contained" >Authenticate</Button>
            </Stack>
        </form>
    );
}

export default LogginForm;