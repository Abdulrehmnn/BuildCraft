const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const connectDB = require("../config/db");
const Project = require("../models/Project");
const Service = require("../models/Service");
const Testimonial = require("../models/Testimonial");
const Team = require("../models/Team");

const projects = [
  {
    slug: "skyline-tower",
    title: "Skyline Tower",
    category: "Commercial",
    location: "Manhattan, NY",
    area: "450,000 sq ft",
    year: "2024",
    img: "/images/projects/skyline-tower.jpg",
    description: "Landmark commercial tower in the heart of Manhattan.",
  },
  {
    slug: "oasis-residence",
    title: "The Oasis Residence",
    category: "Residential",
    location: "Beverly Hills, CA",
    area: "12,500 sq ft",
    year: "2023",
    img: "/images/projects/oasis-residence.jpg",
    description: "Luxury residential estate with modern amenities.",
  },
  {
    slug: "horizon-business",
    title: "Horizon Business Park",
    category: "Commercial",
    location: "Chicago, IL",
    area: "280,000 sq ft",
    year: "2023",
    img: "/images/projects/horizon-business.jpg",
    description: "Modern multi-building business campus.",
  },
  {
    slug: "grand-resort",
    title: "Grand Resort & Spa",
    category: "Hospitality",
    location: "Miami, FL",
    area: "180,000 sq ft",
    year: "2024",
    img: "/images/projects/grand-resort.jpg",
    description: "Full-service resort and spa property.",
  },
  {
    slug: "modern-loft",
    title: "Modern Loft Interior",
    category: "Residential",
    location: "New York, NY",
    area: "4,200 sq ft",
    year: "2023",
    img: "/images/projects/modern-loft.jpg",
    description: "High-end loft renovation in downtown NYC.",
  },
  {
    slug: "metro-mall",
    title: "Metro Shopping Mall",
    category: "Commercial",
    location: "Austin, TX",
    area: "350,000 sq ft",
    year: "2024",
    img: "/images/projects/metro-mall.jpg",
    description: "Retail destination with dining and entertainment.",
  },
];

const services = [
  {
    slug: "residential",
    title: "Residential Construction",
    desc: "Crafting dream homes with precision engineering and premium materials from single-family homes to luxury estates.",
    img: "/images/services/residential.jpg",
    icon: "Home",
    order: 1,
  },
  {
    slug: "commercial",
    title: "Commercial Construction",
    desc: "Building modern commercial spaces that drive growth. Office buildings, retail, and mixed-use developments.",
    img: "/images/services/commercial.jpg",
    icon: "Building2",
    order: 2,
  },
  {
    slug: "renovation",
    title: "Renovation & Remodeling",
    desc: "Transforming existing spaces with expert craftsmanship. Complete interior and exterior renovations.",
    img: "/images/services/renovation.jpg",
    icon: "Hammer",
    order: 3,
  },
  {
    slug: "interior",
    title: "Interior Design",
    desc: "Creating stunning interiors that blend aesthetics with functionality. Customized design solutions for every space.",
    img: "/images/services/interior.jpg",
    icon: "Palette",
    order: 4,
  },
  {
    slug: "architecture",
    title: "Architecture & Planning",
    desc: "Innovative architectural designs that push boundaries while respecting environmental and structural principles.",
    img: "/images/services/architecture.jpg",
    icon: "Ruler",
    order: 5,
  },
  {
    slug: "management",
    title: "Project Management",
    desc: "End-to-end project oversight ensuring timely budget adherence, and quality standards at every phase.",
    img: "/images/services/management.jpg",
    icon: "ClipboardList",
    order: 6,
  },
];

const testimonials = [
  {
    slug: "david",
    quote:
      "BuildCraft transformed our vision into reality. Their attention to detail and commitment to excellence made our corporate headquarters a landmark building. Truly exceptional work.",
    name: "David Harrison",
    role: "CEO, Harrison Enterprises",
    img: "/images/testimonials/david.jpg",
    rating: 5,
  },
  {
    slug: "amanda",
    quote:
      "Working with BuildCraft was an outstanding experience. They delivered our luxury residential project ahead of schedule and under budget. The quality of craftsmanship is unmatched.",
    name: "Amanda Collins",
    role: "Real Estate Developer",
    img: "/images/testimonials/amanda.jpg",
    rating: 5,
  },
  {
    slug: "robert",
    quote:
      "Their innovative approach to construction and project management set them apart. BuildCraft handled our mixed-use development with professionalism and precision from start to finish.",
    name: "Robert Chen",
    role: "Director, Pacific Holdings",
    img: "/images/testimonials/robert.jpg",
    rating: 5,
  },
];

const team = [
  {
    slug: "jonathan",
    name: "Jonathan Mitchell",
    role: "CEO & Founder",
    bio: "25+ years leading landmark construction projects across North America.",
    img: "/images/team/jonathan.jpg",
    order: 1,
  },
  {
    slug: "sarah",
    name: "Sarah Chen",
    role: "Lead Architect",
    bio: "Award-winning architect with a passion for sustainable modern design.",
    img: "/images/team/sarah.jpg",
    order: 2,
  },
  {
    slug: "michael",
    name: "Michael Rodriguez",
    role: "Chief Engineer",
    bio: "Structural engineering expert overseeing complex builds worldwide.",
    img: "/images/team/michael.jpg",
    order: 3,
  },
  {
    slug: "emily",
    name: "Emily Thompson",
    role: "Project Director",
    bio: "Delivers projects on time and budget with meticulous attention to detail.",
    img: "/images/team/emily.jpg",
    order: 4,
  },
];

const seed = async () => {
  try {
    await connectDB();

    await Promise.all([
      Project.deleteMany({}),
      Service.deleteMany({}),
      Testimonial.deleteMany({}),
      Team.deleteMany({}),
    ]);

    await Project.insertMany(projects);
    await Service.insertMany(services);
    await Testimonial.insertMany(testimonials);
    await Team.insertMany(team);

    console.log("Seed complete:");
    console.log(`  Projects: ${projects.length}`);
    console.log(`  Services: ${services.length}`);
    console.log(`  Testimonials: ${testimonials.length}`);
    console.log(`  Team: ${team.length}`);

    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exit(1);
  }
};

seed();
