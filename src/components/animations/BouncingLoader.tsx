import { Box, keyframes, useTheme } from "@mui/material";
import type { BouncingLoaderProps } from "../../helpers/types";

// Animation de rebond
const bounce = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
`;

// Animation de rotation pour le logo
const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;



const BouncingLoader = ({ logo, size = 80 }: BouncingLoaderProps) => {
  const theme = useTheme();
  
  // Couleurs des balles (peuvent être adaptées selon le thème)
  const ballColors = [
    theme.palette.primary.main,
    theme.palette.primary.main,
    theme.palette.primary.main,
    theme.palette.primary.main,
  ];

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "300px",
      }}
    >
      {/* Logo central avec rotation subtile */}
      {logo && (
        <Box
          component="img"
          src={logo}
          alt="Loading..."
          sx={{
            width: size,
            height: size,
            animation: `${rotate} 3s linear infinite`,
            opacity: 0.7,
            zIndex: 1,
          }}
        />
      )}
      
      {/* Balles rebondissantes */}
      {ballColors.map((color, index) => (
        <Box
          key={index}
          sx={{
            position: "absolute",
            width: size / 4,
            height: size / 4,
            borderRadius: "50%",
            backgroundColor: color,
            animation: `${bounce} 1.5s infinite`,
            animationDelay: `${index * 0.2}s`,
            // Positionner les balles en cercle autour du logo
            left: `calc(50% + ${Math.cos((index * Math.PI) / 2) * (size * 0.8)}px)`,
            top: `calc(50% + ${Math.sin((index * Math.PI) / 2) * (size * 0.8)}px)`,
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}
    </Box>
  );
};

export default BouncingLoader;