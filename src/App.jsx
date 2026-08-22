import React from "react";
import { Routes, Route } from "react-router-dom";

// Import all sections
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Experiences from "./sections/Experiences";
import Certificate from "./sections/Certificate";
import Contact from "./sections/Contact";
import Blogs from "./sections/Blogs";
import BlogPostDetail from "./sections/BlogPostDetail";
import Footer from "./sections/Footer";
import PageLayout from "./components/PageLayout";

const App = () => {
  return (
    <div className="w-full relative bg-black">
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Hero />} />
        
        {/* Sub-pages wrapped in the minimalist PageLayout */}
        <Route 
          path="/about" 
          element={
            <PageLayout>
              <About />
            </PageLayout>
          } 
        />
        <Route 
          path="/projects" 
          element={
            <PageLayout>
              <Projects />
            </PageLayout>
          } 
        />
        <Route 
          path="/experiences" 
          element={
            <PageLayout>
              <Experiences />
            </PageLayout>
          } 
        />
        <Route 
          path="/certificates" 
          element={
            <PageLayout>
              <Certificate />
            </PageLayout>
          } 
        />
        <Route 
          path="/blogs" 
          element={
            <PageLayout>
              <Blogs />
            </PageLayout>
          } 
        />
        <Route 
          path="/blogs/:id" 
          element={
            <PageLayout>
              <BlogPostDetail />
            </PageLayout>
          } 
        />
        <Route 
          path="/contact" 
          element={
            <PageLayout>
              <Contact />
            </PageLayout>
          } 
        />
      </Routes>
      
      {/* Global Footer */}
      <main className="container mx-auto max-w-7xl">
        <Footer />
      </main>
    </div>
  );
};

export default App;
