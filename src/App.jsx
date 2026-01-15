// src/pages/StartupBoostDemo.jsx
import React from "react";
import Layout from "./components/layout/Layout";
import AccueilSection from "./components/sections/AccueilSection";
import SolutionsSection from "./components/sections/SolutionsSection";
import ProcessSection from "./components/sections/ProcessSection";
import RealisationsSection from "./components/sections/RealisationsSection";
import BlogSection from "./components/sections/BlogSection";
import ContactSection from "./components/sections/ContactSection";

const StartupBoostDemo = () => {
  return (
    <Layout>
      <AccueilSection />
      <SolutionsSection />
      <ProcessSection />
      <RealisationsSection />
      {/* <BlogSection /> */}
      <ContactSection />
    </Layout>
  );
};

export default StartupBoostDemo;
