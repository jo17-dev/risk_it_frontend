import { TextField, Button, Stack, FormControl, OutlinedInput, InputAdornment, IconButton, FormHelperText } from "@mui/material";
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useState, type FormEvent } from "react";
import axios, { type AxiosResponse } from "axios";
import { baseBackendUrl } from "../../helpers/common";
import { useNavigate, type NavigateFunction } from "react-router-dom";

const SignUpForm = ()=>{
    const [fullname, setFullname] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPasswords, setshowPasswords] = useState(false);
    const [showCOnfirmationPasswords, setshowConfirmationPasswords] = useState(false);

    const navigate:NavigateFunction = useNavigate();

    const [isLoading, setIsLoading] = useState<boolean>(false);


    type FormError = {fullname: string|null, email: string|null, password: string|null, confirmPassword:string|null};

    const [errors, setError] = useState<FormError>({ // this are errors. every entry should be the exact same as confirmPassword
        fullname: null,
        email: null,
        password: null,
        confirmPassword: null
    });

    const initializeErrorsDatas = ()=>{
        setError({fullname: null, email: null, password: null, confirmPassword: null});
    }
    
    const thereIsAnError = ()=>{
        // here we will check error at each

        initializeErrorsDatas();
        

        if(password != confirmPassword){
            setError({
                ...errors, 
                password: "The password should be the same as the confirmed password",
                confirmPassword: "The password should be the same as the confirmed password"
            });
            return true;
        }

        if(!(password.match(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/) && password.length >= 8)){
            setError({
                ...errors, 
                password: "The password should be consistent: 8+ letters, one lowercased, one uppercase and a number"
            });
            return true;
        }
    }

    const handleSubmit = (e: FormEvent)=>{
        e.preventDefault();
        if(thereIsAnError()){
            console.log("error");
            return;
        }else{
            console.log("submited");

            setIsLoading(true);

            axios.post(baseBackendUrl+"/sign-up", {
                email: email,
                password: password,
                fullname: fullname
            })
            .then((value: AxiosResponse)=>{
                console.log(value);
                navigate('/dashboard/my_account');
            })
            .catch((reason:any)=>{
                console.log(reason);
            })
            .finally(()=>{
                setIsLoading(false);
            })
        }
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
                <TextField type="text" required={true} value={fullname} onChange={(e)=>handleValueChange(e.target.value, setFullname)} placeholder="Enter your full name" />
                <TextField type="email" required={true} value={email} onChange={(e)=>handleValueChange(e.target.value, setEmail)} placeholder="Enter your email" />
                <FormControl error={errors.password  != null}>
                    <OutlinedInput
                    placeholder="Enter a consistent password"
                    type={showPasswords ? "text" : "password"}
                    value={password}
                    onChange={(e)=>handleValueChange(e.target.value, setPassword)}
                    required={true}
                    endAdornment={
                        <InputAdornment position="end">
                            <IconButton onClick={()=>{setshowPasswords(!showPasswords)}}
                            >
                                {showPasswords ? <VisibilityOff /> : <Visibility />} 

                            </IconButton>
                        </InputAdornment>
                    }
                    ></OutlinedInput>
                    <FormHelperText> {errors.password} </FormHelperText>
                </FormControl>
                <FormControl error={errors.confirmPassword  != null} >
                    <OutlinedInput
                    placeholder="Confirm the password"
                    type={showCOnfirmationPasswords ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e)=>handleValueChange(e.target.value, setConfirmPassword)} 
                    required={true}
                    endAdornment={
                        <InputAdornment position="end">
                            <IconButton onClick={()=>{setshowConfirmationPasswords(!showCOnfirmationPasswords)}}
                            >
                                {showCOnfirmationPasswords ? <VisibilityOff /> : <Visibility />} 

                            </IconButton>
                        </InputAdornment>
                    }
                    ></OutlinedInput>
                    <FormHelperText> {errors.confirmPassword} </FormHelperText>
                </FormControl>
                <Button loading={isLoading} type="submit" variant="contained" >Send</Button>
            </Stack>
        </form>
    )
}

export default SignUpForm;