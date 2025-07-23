import { ListItem, Typography, Collapse, List, ListItemText, Stack, IconButton, Divider } from "@mui/material"
import type { FAQItem } from "../helpers/types"
import { useState } from "react"
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

const Accordion = ({datas}:{
    datas: FAQItem
})=>{


    const [isOpen, setIsOpen] = useState<boolean>(false);

    const styles = {
        mainContainer: {
            marginTop: '3rem',
            maxWidth: '80%',
            marginInline: 'auto'
        },
        header: {
            cursor: "pointer",
            justifyContent: "space-between"
        }
    }

    return (
        <Stack spacing={1} sx={styles.mainContainer}>
            <Stack onClick={()=>setIsOpen(!isOpen)} direction={'row'} sx={styles.header}  >
                <Typography component={"h4"} variant="h6"> {datas.question} </Typography>
                <IconButton>
                    {isOpen ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                </IconButton>
            </Stack>
            <Collapse in={isOpen}>
                <List>
                    <ListItem>
                        <ListItemText> {datas.response} </ListItemText>
                    </ListItem>
                </List>
            </Collapse>
            <Divider />
        </Stack>
    )
}

export default Accordion;