import { Button, FormControl, IconButton, InputAdornment, OutlinedInput, Stack, TextField, Typography } from "@mui/material";
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import {useContext, useState, type FormEvent } from "react";
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import axios, { AxiosError, type AxiosResponse } from "axios";
import { baseBackendUrl, endpointLogin } from "../../helpers/common";
import type { CustomResponse } from "../../helpers/types";
import { StatusCode } from "../../helpers/StatusCode";
import { useNavigate, type NavigateFunction } from "react-router-dom";
import { sanitizeInput } from "../../helpers/formDatasSanitizer";
import { UserAuthContext } from "../../contexts/UserAuthContext";

const LogginForm = ()=>{


    const [email, setEmail] = useState("procompter1@gmail.com");
    const [password, setPassword] = useState("yesOrno#1");
    const [showPasswords, setshowPasswords] = useState(false);

    const {setUser} = useContext(UserAuthContext);

    // errors comming from fetching backend. they are managed separatly form native errors
    const [httpErrors, setHttpErrors] = useState<string[] | undefined>(undefined);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const navigate: NavigateFunction = useNavigate();

    const handleValueChange = (newValue:string, setter:React.Dispatch<React.SetStateAction<string>>)=>{
        setter(newValue);
    }


    const handleSubmit = (e: FormEvent)=>{
        e.preventDefault();
        console.log("submission of the form");
        setIsLoading(true);
        axios.post(baseBackendUrl + endpointLogin, {
            email: sanitizeInput(email),
            password: sanitizeInput(password)
        })
        .then((value: AxiosResponse<CustomResponse>)=>{
            console.log(value);
            const user = value.data.datas.user;
            setHttpErrors(undefined);
            setUser({
                id: user.id,
                fullName: user.fullname,
                email: user.email,
                createdAt: new Date(user.createdAt),
                updatedAt: new Date(user.updatedAt)
            })
            navigate("/dashboard");
        })
        .catch((reason: AxiosError<CustomResponse>)=>{
            const errorCodes: CustomResponse | undefined = reason.response?.data;
            if(errorCodes != undefined){
                setHttpErrors(
                    errorCodes.code.map((value)=>{
                        return StatusCode[value]
                    })
                );
            }
        })
        .finally(()=>{
            setIsLoading(false);
        })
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
            {
                httpErrors &&
                <Stack border={"1px solid error"} alignItems={'flex-start'} >
                    {httpErrors.map((value, index)=>{
                        return <Stack key={index} padding={0} margin={0} direction={'row'} alignItems={'center'}>
                                <Typography color="error" >
                                    <IconButton color="error" >
                                        <ErrorOutlineIcon />
                                        </IconButton>  {value} 
                                </Typography>
                            </Stack>
                    })}
                </Stack>
            }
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
                <Button loading={isLoading} type="submit" variant="contained" >Authenticate</Button>
            </Stack>
        </form>
    );
}

export default LogginForm;