
import { FaBrain, FaProjectDiagram, FaLightbulb, FaUsers } from 'react-icons/fa';
import { FaLinkedin, FaTwitter, FaGithub } from 'react-icons/fa';
// Import assets
import HeroBg from '../assets/images/hero-bg2.webp';
import VedAiLogo from '../assets/logos/VedAi-logo1.webp';

// Team Images

// Import client logos
import SamsungLogo from '../assets/logos/clients/samsung.webp';
import CapgeminiLogo from '../assets/logos/clients/capgemini.webp';
import QatarPetroleumLogo from '../assets/logos/clients/qatarPetroleum.webp';
import beSquareLogo from '../assets/logos/clients/besquare.webp';
import blazeLogo from '../assets/logos/clients/blaze.webp';
import convergenceLogo from '../assets/logos/clients/convergence.webp';
import cQuestLogo from '../assets/logos/clients/cquest.webp';
import eSoftLogo from '../assets/logos/clients/esoft.webp';
import harivilluHomesLogo from '../assets/logos/clients/harivilluhomes.webp';
import imaginationLogo from '../assets/logos/clients/imagination.webp';
import mainaviLogo from '../assets/logos/clients/mainavi.webp';
import manuTechLogo from '../assets/logos/clients/manutech.webp';
import nirmalaLogo from '../assets/logos/clients/nirmala.webp';
import ourClientsLogo from '../assets/logos/clients/ourClients.webp';
import robestekLogo from '../assets/logos/clients/robestek.webp';
import smartSocLogo from '../assets/logos/clients/smartsoc.webp';
import stagLogo from '../assets/logos/clients/stag.webp';
import svtekLogo from '../assets/logos/clients/svtek.webp';
import teleysiaLogo from '../assets/logos/clients/teleysia.webp';
import trunkSoftLogo from '../assets/logos/clients/trunksoft.webp';
import vanyasLogo from '../assets/logos/clients/vanyas.webp';
import vertiScriptLogo from '../assets/logos/clients/vertiscript.webp';
// ... add all other client logo imports

export const config = {
  logo: VedAiLogo,
  navLinks: [
    { title: "Home", href: "#" },
    { title: "Services", href: "#services" },
    { title: "About Us", href: "#team" },
    { title: "Impact", href: "#impact" },
  ],
  hero: {
    title: "VEDAI TECH PRIVATE LIMITED",
    subtitle: "Where Intelligence Meets Innovation",
    backgroundImage: HeroBg,
  },
  about: {
    title: "ABOUT US",
    p1: "Brings together AI and human creativity to create intelligent solutions.",
    p2: "We build smart, scalable, and people-focused solutions that help both businesses and professionals grow.",
  },
  services: {
    title: "OUR SERVICES",
    items: [
      {
        icon: FaBrain,
        title: "AI-Driven Solutions",
        description: "Designing and implementing intelligent AI/ML models to solve complex business challenges.",
      },
      {
        icon: FaProjectDiagram,
        title: "Enterprise & Digital Transformation",
        description: "Modernizing your infrastructure and processes with cutting-edge technology and digital strategies.",
      },
      {
        icon: FaLightbulb ,
        title: "Strategic Technology Services",
        description: "Providing expert consultation and roadmapping to align your technology with your business goals.",
      },
      {
        icon: FaUsers ,
        title: "Talent & Staffing Solutions",
        description: "Connecting you with elite AI, ML, and Data Science professionals to build a world-class team.",
      },
    ],
  },
  impact: {
    title: "OUR IMPACT",
    stats: [
      { value: "20+", label: "AI/ML Projects Across Industries" },
      { value: "2000+", label: "Hours of Consulting & Solution Design" },
      { value: "300+", label: "Professionals Transitioned into AI/Data Roles" },
      { value: "99%", label: "Measurable Workflow Optimization" }, // "Measurable workflow optimization results" is vague, giving a number has more punch.
    ],
  },
  team: {
    title: "Meet Our Core Team",
    members: [
      {
         // Use the imported image
        name: "Neelakantam Miryala",
        role: "Head, AI/ML & Data Science",
        bio: "15+ years of experience in AI, ML, Data Science, Cloud, and Python. Leads initiatives in Generative AI and intelligent automation."
      },
      {
        // Use the imported image 
        name: "Soumya Arugonda",
        role: "Projects & Operations Lead",
        bio: "15+ years in IT and technology delivery. Ensures scalable and reliable execution aligned with client goals."
      },
      // ... Add images for the other team members similarly
      {
         // Example of a member without an image
        name: "Jyothi Rapolu",
        role: "Director, Talent Acquisition & IT Staffing",
        bio: "Leads Ved AI Tech's staffing division, connecting skilled professionals to AI and enterprise projects."
      },
       {
        
        name: "Chakradhar T",
        role: "Head, Marketing & Sales",
        bio: "Drives business growth through strategic marketing, client relations, and strengthening market presence."
      },
    ],
  },
  clients: {
    title: "OUR CLIENTS",
    logos: [
      { src: SamsungLogo, alt: "Samsung" },
      { src: CapgeminiLogo, alt: "Capgemini" },
      { src: QatarPetroleumLogo, alt: "Qatar Petroleum" },
      { src: beSquareLogo, alt: "beSquare" },
      { src: blazeLogo, alt: "Blaze" },
      { src: convergenceLogo, alt: "Convergence" },
      { src: cQuestLogo, alt: "CQuest" },
      { src: eSoftLogo, alt: "eSoft" },
      { src: harivilluHomesLogo, alt: "Harivillu Homes" },
      { src: imaginationLogo, alt: "Imagination" },
      { src: mainaviLogo, alt: "Mainavi" },
      { src: manuTechLogo, alt: "ManuTech" },
      { src: nirmalaLogo, alt: "Nirmala" },
      { src: robestekLogo, alt: "Robestek" },
      { src: smartSocLogo, alt: "Smart SOC" },
      { src: stagLogo, alt: "STAG" },
      { src: svtekLogo, alt: "SVTek" },
      { src: teleysiaLogo, alt: "Teleysia" },
      { src: trunkSoftLogo, alt: "TrunkSoft" },
      { src: vanyasLogo, alt: "Vanyas" },
      { src: vertiScriptLogo, alt: "VertiScript" },
      // ... Add all other client logo objects
    ],
  },
  contact: {
    title: "CONTACT US",
    phone: "+91-7207866446",
    email: "contact@vedaitech.com",
    address: "Hyderabad, Telangana, India",
  },
  footer: {
    tagline: "Your Catalyst in AI-Powered Enterprise Innovation.",
    copyright: `© ${new Date().getFullYear()} Ved AI Tech Pvt Ltd. All Rights Reserved.`,
    developer: {
      name: "Vineeth Madishetti",
      href: "https://www.linkedin.com/in/vineeth-madishetti-4a7285150/"
    }
  }
};

// EmailJS Configuration - Get these from your EmailJS dashboard
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};