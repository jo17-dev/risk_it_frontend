import * as React from 'react';
import Button from '@mui/material/Button';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Grow from '@mui/material/Grow';
import Paper from '@mui/material/Paper';
import Popper from '@mui/material/Popper';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import Stack from '@mui/material/Stack';
import { CustomThemeContext } from '../../contexts/CustomThemeContext';
import PaletteIcon from '@mui/icons-material/Palette';

const MenuListComposition = ( {sx={}}: {sx?:any} )=> {
  const [open, setOpen] = React.useState(false);
  const anchorRef = React.useRef<HTMLButtonElement>(null);

  const {setCurrentTheme} = React.useContext(CustomThemeContext);

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event: Event | React.SyntheticEvent) => {
    if (
      anchorRef.current &&
      anchorRef.current.contains(event.target as HTMLElement)
    ) {
      return;
    }

    setOpen(false);
  };

  function handleListKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'Tab') {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  }

  // return focus to the button when we transitioned from !open -> open
  const prevOpen = React.useRef(open);
  React.useEffect(() => {
    if (prevOpen.current === true && open === false) {
      anchorRef.current!.focus();
    }

    prevOpen.current = open;
  }, [open]);

  return (
    <Stack  direction="row" spacing={2}>
      <div>
        <Button
          sx={sx}
          ref={anchorRef}
          id="composition-button"
          aria-controls={open ? 'composition-menu' : undefined}
          aria-expanded={open ? 'true' : undefined}
          aria-haspopup="true"
          onClick={handleToggle}
        >
          <PaletteIcon />
          Theme
        </Button>
        <Popper
          sx={{zIndex: 4}}
          open={open}
          anchorEl={anchorRef.current}
          role={undefined}
          placement="bottom-start"
          transition
          disablePortal
        >
          {({ TransitionProps, placement }) => (
            <Grow
              {...TransitionProps}
              style={{
                transformOrigin:
                  placement === 'bottom-start' ? 'left top' : 'left bottom',
              }}
            >
              <Paper>
                <ClickAwayListener onClickAway={handleClose}>
                  <MenuList
                    autoFocusItem={open}
                    id="composition-menu"
                    aria-labelledby="composition-button"
                    onKeyDown={handleListKeyDown}
                  >
                    <MenuItem onClick={(e)=>{
                      setCurrentTheme({color: "blue", mode: "light"});
                      
                      handleClose(e);
                    }}>Blue - Light</MenuItem>
                    <MenuItem onClick={(e)=>{
                      setCurrentTheme({color: "blue", mode: "dark"});
                      handleClose(e);
                    }}>Blue - Dark</MenuItem>
                    <MenuItem onClick={(e)=>{
                      setCurrentTheme({color: "gold", mode: "light"});
                      handleClose(e);
                    }}>Gold - Light</MenuItem>
                    <MenuItem onClick={(e)=>{
                      setCurrentTheme({color: "gold", mode: "dark"});
                      handleClose(e);
                    }}>Gold - Dark</MenuItem>
                    <MenuItem onClick={(e)=>{
                      setCurrentTheme({color: "red", mode: "dark"});
                      handleClose(e);
                    }}>Red - Dark</MenuItem>
                    <MenuItem onClick={(e)=>{
                      setCurrentTheme({color: "red", mode: "light"});
                      handleClose(e);
                    }}>Red - Light</MenuItem>
                  </MenuList>
                </ClickAwayListener>
              </Paper>
            </Grow>
          )}
        </Popper>
      </div>
    </Stack>
  );
}


export default MenuListComposition;