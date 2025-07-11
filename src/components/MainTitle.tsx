// this is a component for main page of auth titles

import { Typography, useTheme } from "@mui/material";

const MainTitle = ({content}: {content:string})=>{
    const color = useTheme().palette.primary.main;
    return(
        <Typography 
            component={"h2"} 
            variant="h4"
            marginTop={"2rem"}
            textAlign={"center"}
            color={color}
        >
            {content}
        </Typography>
    )
}

export default MainTitle;