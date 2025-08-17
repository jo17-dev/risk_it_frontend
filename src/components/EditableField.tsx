import { IconButton, Stack, TextField, Typography } from "@mui/material";
import { useState } from "react";
import SaveIcon from '@mui/icons-material/Save';
import EditIcon from '@mui/icons-material/Edit';
import CloseIcon from '@mui/icons-material/Close';
import type {AxiosError, AxiosResponse } from "axios";
import type { CustomResponse } from "../helpers/types";

const EditableField = (
    {defautvalue, onSave, placeholder="Enter a new value here", onSucceed, onFailed, label}:
    {
        defautvalue: string,
        label:string, // label of the related value to use in the request body
        onSave: (requestDatas: object)=>Promise<AxiosResponse<CustomResponse>>,
        placeholder?:string,
        onSucceed?: (response: CustomResponse)=>void
        onFailed?: (response: CustomResponse)=>void
    }
)=>{


    const [loading, setLoading] = useState<boolean>(false);

    const [value, setValue] = useState<string>(defautvalue);

    const [isEditMode, setIsEditMode] = useState<boolean>(false);

    const handleSave = ()=>{
        setLoading(true);
        const finalBody: any = {};


        finalBody[label] = value;
        
        console.log("final body:: ", finalBody)

        onSave({
            ...finalBody
        })
        .then((value: AxiosResponse<CustomResponse>)=>{
            typeof(onSucceed) != 'undefined' && onSucceed(value.data);
            setIsEditMode(false);
        })
        .catch((reason: AxiosError<CustomResponse>)=>{

            if(typeof(onFailed) != 'undefined' && reason.response?.data){
                onFailed(reason.response.data);
            }
            
        })
        .finally(()=>{
            setLoading(false);
        })
    }

    const handleCancelEdit = ()=>{
        setIsEditMode(false);
        setValue(defautvalue);
    }


    // toogle between edit & normal mode
    const toogleMode = ()=>{
        setIsEditMode(!isEditMode);
    }

    const styles = {
        input:{
            border: "none",
            borderRadius: 0
        },
        typography: {
            padding: '1rem'
        }
    }

    return (
        isEditMode ?
            
        <Stack direction={'row'}justifyContent={'space-between'}>
                <TextField
                    sx={styles.input}
                    // variant="outlined"
                    fullWidth
                    placeholder={placeholder}
                    onKeyDown={(e) => {
                        if (e.key === ' ') {
                            e.stopPropagation(); // Empêche la propagation de l'événement espace
                        }
                    }}
                    onChange={
                        (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>)=>{
                        setValue(e.target.value)
                    }}
                    value={value}
                />

            <Stack paddingY={'.5rem'} direction={'row'} spacing={0}>
                <IconButton type="button" onClick={handleCancelEdit}>
                    <CloseIcon color="warning" />
                </IconButton>
                <IconButton type="button" loading={loading} onClick={handleSave}>
                    <SaveIcon color="primary" />
                </IconButton>
            </Stack>
            
        </Stack>
        :          

        <Stack direction={'row'} justifyContent={'space-between'} >
            <Typography sx={styles.typography}>
                {value}
            </Typography>
            <Stack padding={'.5rem'}>
                <IconButton type="button" onClick={toogleMode}>
                    <EditIcon color="primary" />
                </IconButton>
            </Stack>
        </Stack>
    )
;
}

export default EditableField;