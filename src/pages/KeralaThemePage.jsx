import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Section from "../components/Section";
import Section2 from "../components/Section2";
import Footer from "../components/Footer";
import festive from '../assets/festiveSeason.jpg'

import kathakaliImg from '../assets/kathakali2.jpg';
import houseboatImg from '../assets/houseboatImg2.jpg';
import ayurvedaImg from '../assets/ayurvedaImg2.jpg';
import onamImg from '../assets/onam.jpg';
import vishuImg from '../assets/vishu.jpg';
import thrissurImg from '../assets/thrissurImg2.jpg';

const KeralaThemePage = () => {
  const cultureItems = [
  { name: "Kathakali", description: "Classical dance drama of Kerala.", image: kathakaliImg },
  { name: "Houseboats", description: "Stay on serene Kerala backwaters.", image: houseboatImg },
  { name: "Ayurveda", description: "Ancient wellness and healing methods.", image: ayurvedaImg },
];

const festivalItems = [
  { name: "Onam", description: "Harvest festival with pookalam and sadhya.", image: onamImg },
  { name: "Vishu", description: "Malayalam New Year festival.", image: vishuImg },
  { name: "Thrissur Pooram", description: "Spectacular temple festival.", image: thrissurImg },
];

  

 

  return (
    <>
      <Navbar />
      <Hero />
      <Section id="culture" title="Culture" items={cultureItems} />
      <Section id="festivals" title="Festivals" items={festivalItems} />
      
      <Section2/>
      <Footer />
    </>
  );
};

export default KeralaThemePage;
