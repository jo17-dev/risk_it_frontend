import { Typography } from "@mui/material";
import { useParams } from "react-router-dom";

const EditProviderPage = ()=>{

    const params = useParams()

    return <Typography>Edit a provider from: {params.id}  </Typography>
}


export default EditProviderPage;