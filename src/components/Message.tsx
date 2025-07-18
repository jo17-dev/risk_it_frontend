import { Stack, Typography } from "@mui/material";
import type { ChatMessage } from "../helpers/types";
import { grey } from "@mui/material/colors";

const Message = ({message, style}:
    {message: ChatMessage, style?: object}
)=>{


    const styles = {
        mainContainer:{
            borderRadius: '4px',
            border: "1px solid " + grey[700],
            padding: '0.4rem',
            ...style
        }
    }

    return (
        <Stack sx={styles.mainContainer} spacing={3}>
            <Stack direction={'row'} justifyContent={'space-between'}>
                <Typography> {message.owner} </Typography>
                <Typography> {message.sentAt.toLocaleTimeString()+" , " + message.sentAt.toLocaleDateString()} </Typography>
            </Stack>
            <Typography>
                {message.content}
            </Typography>
        </Stack>
    );
}

export default Message;