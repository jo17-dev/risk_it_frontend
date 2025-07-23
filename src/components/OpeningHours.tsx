import {List, ListItem, ListItemIcon, ListItemText, Stack, Table, TableBody, TableCell, TableRow, Typography } from "@mui/material";
import AccessTimeFilledIcon from '@mui/icons-material/AccessTimeFilled';
import { grey } from "@mui/material/colors";

const OpeningHours = ()=>{
    return (
        <>
        <List>
            <ListItem disablePadding>
                <ListItemIcon>
                    <AccessTimeFilledIcon fontSize="large" color="primary" />
                </ListItemIcon>
                <ListItemText> We reply faster on theses hours </ListItemText>
            </ListItem>
            </List>

            <Table>
                <TableBody>
                    <TableRow>
                        <TableCell>
                            <Typography>Monday</Typography>
                        </TableCell>
                        <TableCell>
                            <Stack>
                                <Typography sx={{color: grey[600]}} > 8AM - 2PM</Typography>
                                <Typography sx={{color: grey[600]}} >10PM - 12AM</Typography>
                            </Stack>
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell>
                            <Typography>Tuesday</Typography>
                        </TableCell>
                        <TableCell>
                            <Stack>
                                <Typography sx={{color: grey[600]}} > 8AM - 2PM</Typography>
                                <Typography sx={{color: grey[600]}} >10PM - 12AM</Typography>
                            </Stack>
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell>
                            <Typography>Wednesday</Typography>
                        </TableCell>
                        <TableCell>
                            <Stack>
                                <Typography sx={{color: grey[600]}} > 8AM - 2PM</Typography>
                                <Typography sx={{color: grey[600]}} >10PM - 12AM</Typography>
                            </Stack>
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell>
                            <Typography>Thursday</Typography>
                        </TableCell>
                        <TableCell>
                            <Stack>
                                <Typography sx={{color: grey[600]}} > 8AM - 2PM</Typography>
                                <Typography sx={{color: grey[600]}} >10PM - 12AM</Typography>
                            </Stack>
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell>
                            <Typography>Friday</Typography>
                        </TableCell>
                        <TableCell>
                            <Stack>
                                <Typography sx={{color: grey[600]}} > 8AM - 2PM</Typography>
                                <Typography sx={{color: grey[600]}} >10PM - 12AM</Typography>
                            </Stack>
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </>
    )
}

export default OpeningHours;