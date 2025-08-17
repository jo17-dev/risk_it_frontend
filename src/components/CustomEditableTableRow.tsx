import { IconButton, Stack, TableCell, TableRow, TextField, type TableRowProps } from "@mui/material";
import ModeEditRoundedIcon from '@mui/icons-material/ModeEditRounded';
import SaveIcon from '@mui/icons-material/Save';
import ClearIcon from '@mui/icons-material/Clear';
import { useState } from "react";


interface CustomTableRowProps extends TableRowProps {
    titleCellContent: string,
    dataCellContent: string | number,
    cellStyle?: any,
    onSaveDatas: (data?:any)=>void
}

const CustomEditableTableRow : React.FC<CustomTableRowProps> = ({
    titleCellContent,
    dataCellContent,
    cellStyle,
    onSaveDatas,
    ...props
})=>{

    const [isEditMode, setIsEditMode] = useState<boolean>(false);
    const [tmpDatas, setTmpDatas] = useState< typeof dataCellContent > ("");

    const handleSaveDatas = ()=>{
        onSaveDatas(tmpDatas);
        setIsEditMode(false);
    }

    const handleCancelEditMode = ()=>{
        console.log("canceled");
        setIsEditMode(false);
        setTmpDatas("");
    }

    const handleActivateEditMode = ()=>{
        console.log("trying to edit");
        setIsEditMode(true);
        setTmpDatas("");
    }

    return (
        <TableRow
            {...props}
        >
            <TableCell sx={cellStyle}> {titleCellContent} </TableCell>
            <TableCell width={'45%'} sx={cellStyle} >
                {
                    isEditMode ? 
                    <TextField 
                     size="small"
                     fullWidth ={true}
                     type={typeof dataCellContent}
                     value={tmpDatas} 
                     onChange={(e)=>setTmpDatas(e.target.value)} 
                     placeholder="new content here" 
                    /> :
                    dataCellContent
                } 
            </TableCell>
            <TableCell sx={cellStyle} >
                {
                    !isEditMode ?
                    <IconButton onClick={handleActivateEditMode} >
                        <ModeEditRoundedIcon color="primary" titleAccess="Edit" /> 
                    </IconButton> :

                    <Stack direction={'row'} >
                        <IconButton onClick={handleSaveDatas} >
                            <SaveIcon color="success" titleAccess="Save" /> 
                        </IconButton>
                        <IconButton onClick={handleCancelEditMode} >
                            <ClearIcon color="error" titleAccess="Cancel" /> 
                        </IconButton>
                    </Stack>
                }
            </TableCell>
        </TableRow>
    )
}

export default CustomEditableTableRow;