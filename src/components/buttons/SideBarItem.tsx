import { Link as RouterLink, type LinkProps as RouterLinkProps } from 'react-router-dom';
import { ListItemButton, type ListItemButtonProps } from "@mui/material";
import { forwardRef } from "react";

const SideBarItem = forwardRef<
  HTMLAnchorElement,
  ListItemButtonProps & RouterLinkProps
>((props, ref) => (
  <ListItemButton 
    component={RouterLink}
    ref={ref}
    {...props}
  />
));
export default SideBarItem;