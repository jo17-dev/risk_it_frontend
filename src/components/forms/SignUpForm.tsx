import { TextField, Button, Stack, FormControl, InputLabel, OutlinedInput, InputAdornment, IconButton } from "@mui/material";
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useState, type FormEvent } from "react";

const SignUpForm = ()=>{
    const [fullname, setFullname] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPasswords, setshowPasswords] = useState(false);
    const [showCOnfirmationPasswords, setshowConfirmationPasswords] = useState(false);
    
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
                <FormControl>
                    <OutlinedInput
                    placeholder="Enter a consistent password"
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
                <FormControl>
                    <OutlinedInput
                    placeholder="Confirm the password"
                    type={showCOnfirmationPasswords ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e)=>handleValueChange(e.target.value, setConfirmPassword)} 
                    endAdornment={
                        <InputAdornment position="end">
                            <IconButton onClick={()=>{setshowConfirmationPasswords(!showCOnfirmationPasswords)}}
                            >
                                {showCOnfirmationPasswords ? <VisibilityOff /> : <Visibility />} 

                            </IconButton>
                        </InputAdornment>
                    }
                    ></OutlinedInput>
                </FormControl>
                <Button type="submit" variant="contained" >Send</Button>
            </Stack>
        </form>
    )
}

export default SignUpForm;