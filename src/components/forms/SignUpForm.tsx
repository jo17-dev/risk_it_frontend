import { TextField, Button, Stack } from "@mui/material";
import { useState, type FormEvent } from "react";

const SignUpForm = ()=>{
    const [fullname, setFullname] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    
    const handleSubmit = (e: FormEvent)=>{
        e.preventDefault();
        console.log("submited");
    }


    const handleValueChange = (newValue:string, setter:React.Dispatch<React.SetStateAction<string>>)=>{
        setter(newValue);
    }


    const styles = {
        formContainer: {
            width: "100%",
            maxWidth: "300px",
            marginInline: "auto",
            marginTop: "4rem"
        }
    }


    return (
        <form method="post" style={styles.formContainer} onSubmit={handleSubmit}>
            <Stack spacing={2}>
                <TextField type="text" value={fullname} onChange={(e)=>handleValueChange(e.target.value, setFullname)} placeholder="Enter your full name" />
                <TextField type="email" value={email} onChange={(e)=>handleValueChange(e.target.value, setEmail)} placeholder="Enter your email" />
                <TextField type="password" value={password} onChange={(e)=>handleValueChange(e.target.value, setPassword)} placeholder="Enter a consistent password" />
                <TextField type="password" value={confirmPassword} onChange={(e)=>handleValueChange(e.target.value, setConfirmPassword)} placeholder="Confirm the password" />
                <Button type="submit" variant="contained" >Send</Button>
            </Stack>
        </form>
    )
}

export default SignUpForm;