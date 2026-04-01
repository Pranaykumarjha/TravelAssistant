import { styled } from "@mui/material/styles";

// 🔹 Form controls (filters)
export const FormControlSx = {
  m: 1,
  minWidth: 120,
  mb: 2,
};

// 🔹 Select spacing
export const SelectEmptySx = {
  mt: 2,
};

// 🔹 Loading state (centered + responsive)
export const LoadingBox = styled("div")(() => ({
  height: "60vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
}));

// 🔹 Main container
export const ContainerBox = styled("div")(() => ({
  padding: "20px",
  height: "100%",
  overflow: "hidden",
}));

// 🔹 Scrollable list
export const ListSx = {
  height: "75vh",
  overflowY: "auto",
  paddingRight: "8px",

  // 🔥 smooth scrolling
  scrollBehavior: "smooth",

  // 🔥 scrollbar styling (modern look)
  "&::-webkit-scrollbar": {
    width: "6px",
  },
  "&::-webkit-scrollbar-track": {
    background: "#f1f1f1",
    borderRadius: "10px",
  },
  "&::-webkit-scrollbar-thumb": {
    background: "#888",
    borderRadius: "10px",
  },
  "&::-webkit-scrollbar-thumb:hover": {
    background: "#555",
  },
};

// 🔹 Optional spacing helper
export const MarginBottomSx = {
  mb: 2,
};