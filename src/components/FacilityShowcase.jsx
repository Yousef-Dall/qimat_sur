// src/components/FacilityShowcase.jsx
import React from "react";
import { Box, Typography, Container, Card } from "@mui/material";
import { useI18n } from "../i18n/I18nProvider";
import facilityImg from "../assets/qsmt-facility.jpg";
import certificateImg from "../assets/cirtificate.jpg"; // <- new image

import { motion } from "framer-motion";
const MotionBox = motion(Box);
const MotionCard = motion(Card);
const MotionTypography = motion(Typography);

export default function FacilityShowcase({
  src = facilityImg,
  certSrc = certificateImg,
}) {
  const { t } = useI18n();

  const fadeUp = {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
  };

  const items = [
    {
      key: "facility",
      src,
      alt: t("facility.alt", "QSMT workshop frontage with signage"),
      delay: 0,
    },
    {
      key: "certificate",
      src: certSrc,
      alt: t("facility.certificate_alt", "QSMT certifications"),
      delay: 0.08,
    },
  ];

  return (
    <Box component="section" aria-labelledby="facility-title">
      <Container maxWidth="lg" disableGutters>
        {/* top rule */}
        <MotionBox
          initial={{ opacity: 0, scaleX: 0.2 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          sx={{
            mx: "auto",
            mb: 6,
            height: 2,
            width: "60%",
            background: "rgba(255,255,255,.3)",
            transformOrigin: "center",
            borderRadius: 1,
          }}
        />

        {/* heading */}
        <MotionTypography
          id="facility-title"
          component="h2"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          sx={{
            fontWeight: 700,
            fontSize: "clamp(1.8rem,4vw,2.5rem)",
            textAlign: "center",
            mb: 6,
            color: "#fff",
            textShadow: "0 2px 8px rgba(0,0,0,.3)",
          }}
        >
          {t("facility.title", "Our Facility")}
        </MotionTypography>

        {/* grid of cards: stacked on mobile, 2-up on md+ */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: { xs: 2.5, md: 3 },
            justifyItems: "center",
          }}
        >
          {items.map((it) => (
            <MotionCard
              key={it.key}
              component="figure"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: it.delay }}
              whileHover={{ y: -8 }}
              sx={{
                m: 0,
                width: { xs: "96%", sm: "92%", md: "100%" },
                maxWidth: 1200,
                borderRadius: "20px",
                overflow: "hidden",
                background: "rgba(255,255,255,.1)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,.2)",
                boxShadow: "0 20px 60px rgba(0,0,0,.3)",
              }}
            >
              {/* keep a stable aspect for smooth resize */}
              <Box sx={{ position: "relative", width: "100%", aspectRatio: "7/5" }}>
                <MotionBox
                  component="img"
                  src={it.src}
                  alt={it.alt}
                  loading="lazy"
                  initial={{ scale: 1.02 }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 120, damping: 18 }}
                  sx={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </Box>
            </MotionCard>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
