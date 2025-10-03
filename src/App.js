import React from "react";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";
import muiTheme from "./theme/muiTheme";

import { I18nProvider, useI18n } from "./i18n/I18nProvider";

import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import FacilityShowcase from "./components/FacilityShowcase";
import AboutServices from "./components/AboutServices";
import SpecialisedBrands from "./components/SpecialisedBrands";
import TechCapacityApproach from "./components/TechCapacityApproach";
import LocationSection from "./components/LocationSection";
import Carousel from "./components/Carousel";
import TeamWhoIsWho from "./components/TeamWhoIsWho";
import ContactSection from "./components/ContactSection";
import SiteFooter from "./components/SiteFooter";

import img1 from "./assets/g1.jpg";
import img2 from "./assets/g2.jpg";
import img3 from "./assets/g3.jpg";
import img4 from "./assets/g4.jpg";
import img5 from "./assets/g5.jpg";
import img6 from "./assets/g6.jpg";
import img7 from "./assets/g7.jpg";
import img8 from "./assets/g8.jpg";
import img9 from "./assets/g9.jpg";
import img10 from "./assets/g10.jpg";
import img11 from "./assets/g11.jpg";

function AppContent() {
  const { lang } = useI18n();
  const isAr = lang === "ar";

  const gallery = [
    { src: img1 },
    { src: img2 },
    { src: img3 },
    { src: img4 },
    { src: img5 },
    { src: img6 },
    { src: img7 },
    { src: img8 },
    { src: img9 },
    { src: img10 },
    { src: img11 },
  ];

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: "100vh",
          position: "relative",
          direction: isAr ? "rtl" : "ltr",
        }}
        dir={isAr ? "rtl" : "ltr"}
      >
        <Box component="section" sx={{ py: 2 }}>
          <Header />
        </Box>

        <Box component="section" sx={{ py: 2 }}>
          <HeroBanner />
        </Box>

        <Box component="section" sx={{ py: 2 }}>
          <FacilityShowcase />
        </Box>

        <Box component="section" sx={{ py: 2 }}>
          <AboutServices />
        </Box>

        <Box component="section" sx={{ py: 2 }}>
          <SpecialisedBrands />
        </Box>

        <Box component="section" sx={{ py: 2 }}>
          <TechCapacityApproach />
        </Box>

        <Box component="section" sx={{ py: 2 }}>
          <LocationSection />
        </Box>

        <Box component="section" sx={{ py: 2 }}>
          <Carousel
            images={gallery}
            intervalMs={1500}
            aspect="16/9"
            titleEn="Gallery"
            titleAr="المعرض"
            titleAlign="center"
          />
        </Box>

        <Box component="section" sx={{ py: 2 }}>
          <TeamWhoIsWho />
        </Box>

        <Box component="section" sx={{ pt: 2, pb: 0 }}>
          <ContactSection />
        </Box>

        <SiteFooter />
      </Box>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <AppContent />
    </I18nProvider>
  );
}
