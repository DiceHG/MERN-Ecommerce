import { Box, useColorModeValue } from "@chakra-ui/react";
import { Routes, Route } from "react-router";

import HomePage from "./pages/HomePage.jsx";
import CreatePage from "./pages/CreatePage.jsx";
import NavBar from "./components/NavBar.jsx";

const App = () => {
  return (
    <>
      <Box minH="100vh" bg={useColorModeValue("gray.300", "gray.900")}>
        <NavBar />
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="/create" element={<CreatePage />} />
        </Routes>
      </Box>
    </>
  );
};

export default App;
