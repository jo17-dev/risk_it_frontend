import { Button, Stack, TextField } from "@mui/material";
import { useState, type FormEvent } from "react";

const LogginForm = ()=>{


    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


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
                <TextField type="password" value={password} onChange={(e)=>handleValueChange(e.target.value, setPassword)} placeholder="Enter your password" />
                <Button type="submit" variant="contained" >Authenticate</Button>
            </Stack>
        </form>
    );
}

export default LogginForm;