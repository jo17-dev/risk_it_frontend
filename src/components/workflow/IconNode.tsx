// components/IconNode.tsx
import { useTheme } from "@mui/material";
import { Handle, Position, type NodeProps } from '@xyflow/react';

import { Box, Typography } from '@mui/material';
import type {IconNodeType } from "../../helpers/types";

const IconNode = (props: NodeProps<IconNodeType>) => {
  const { data, selected } = props;
  const theme = useTheme();
  
  return (
    <div 
      style={{
        border: `2px solid ${selected ? theme.palette.primary.main : '#eee'}`,
        borderRadius: '10px',
        padding: '10px',
        backgroundColor: theme.palette.background.paper,
        boxShadow: theme.shadows[2],
        minWidth: '150px',
        fontFamily: theme.typography.fontFamily
      }}
    >
      <Handle 
        type="target" 
        position={Position.Left} 
        style={{ 
          width: 8,
          height: 8,
          background: theme.palette.secondary.main 
        }} 
      />
      
      <Typography 
        variant="subtitle2" 
        align="center"
        sx={{ 
          fontWeight: 'bold',
          color: theme.palette.text.primary,
          mb: 1
        }}
      >
        {data.header}
      </Typography>
      
      <Box display="flex" justifyContent="center" my={1}>
        <img 
          src={data.icon} 
          alt="Node icon" 
          style={{ 
            width: '40px', 
            height: '40px',
            borderRadius: '5px',
            objectFit: 'contain'
          }} 
        />
      </Box>
      
      <Typography 
        variant="caption" 
        align="center"
        sx={{ 
          display: 'block',
          color: theme.palette.text.secondary,
          mt: 1
        }}
      >
        {data.footer}
      </Typography>
      
      <Handle 
        type="source" 
        position={Position.Right} 
        style={{ 
          width: 8,
          height: 8,
          background: theme.palette.primary.main 
        }} 
      />
    </div>
  );
};

export default IconNode;