import { FleetItem, ServiceItem, Destination, Testimonial } from "./types";

export const FLEET_DATA: FleetItem[] = [
  {
    id: "cars",
    title: "Cars (Sedan / Hatchback)",
    description:
      "Ideal for couples, solo travelers, and small families seeking comfort and efficiency.",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800&auto=format&fit=crop",
    capacity: "1-4 Passengers",
    features: [
      "A/C Available",
      "Clean Interiors",
      "Trunk Space",
      "Fuel Efficient",
    ],
  },
  {
    id: "vans",
    title: "Vans (Mini / 9 / 14 Seater)",
    description:
      "Perfect for families, friend groups, and those with extra luggage.",
    image:
      "https://images.unsplash.com/photo-1532939163844-547f958e91b4?q=80&w=800&auto=format&fit=crop",
    capacity: "Up to 14 Passengers",
    features: [
      "Spacious Cabin",
      "Full A/C",
      "Dual Sliding Doors",
      "Dedicated Luggage Area",
    ],
  },
  {
    id: "buses",
    title: "Buses",
    description:
      "Best for large groups, corporate tours, and multi-family adventures.",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=800&auto=format&fit=crop",
    capacity: "20-50+ Passengers",
    features: [
      "On-board Entertainment",
      "Reclining Seats",
      "Tour Guide Mic",
      "Overhead Storage",
    ],
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "airport",
    title: "Airport Transfers",
    description:
      "Reliable CMB Airport pickup and drop-off with meet & greet service.",
    icon: "fa-plane-arrival",
  },
  {
    id: "daytours",
    title: "Day Tours",
    description:
      "Explore Kandy, Galle, or Sigiriya in a single day with local expertise.",
    icon: "fa-map-location-dot",
  },
  {
    id: "multiday",
    title: "Multi-Day Rounds",
    description:
      "Customized itineraries covering the hill country, beaches, and historic cities.",
    icon: "fa-calendar-days",
  },
  {
    id: "corporate",
    title: "Corporate Transport",
    description:
      "Professional mobility solutions for business meetings and events.",
    icon: "fa-briefcase",
  },
  {
    id: "wedding",
    title: "Event & Wedding",
    description:
      "Coordinated transport for large groups, weddings, and conferences.",
    icon: "fa-church",
  },
  {
    id: "ondemand",
    title: "On-Demand Rides",
    description: "Quick city transfers and last-minute booking availability.",
    icon: "fa-clock",
  },
];

export const DESTINATIONS: Destination[] = [
  {
    name: "Colombo",
    description: "The vibrant heart of Sri Lanka.",
    image:
      "https://t3.ftcdn.net/jpg/05/53/80/46/360_F_553804628_lq0I8lw9gVyHZx8lY5XPCKImbNb8wQ6Z.jpg",
  },
  {
    name: "Sigiriya",
    description: "The magnificent Lion Rock fortress.",
    image:
      "https://wallpapers.com/images/hd/sri-lanka-ancient-city-sigiriya-yl2a01gga8ogmfpu.jpg",
  },
  {
    name: "Kandy",
    description: "Sacred city and cultural capital.",
    image:
      "https://images.squarespace-cdn.com/content/v1/5a3bb03b4c326d76de73ddaa/64166deb-5566-459e-9c4d-a4d8413c97fd/The_Common_Wanderer_-4336.jpg",
  },
  {
    name: "Ella",
    description: "Breathtaking hill country views.",
    image:
      "https://diyanillakelleestatebungalow.com/wp-content/uploads/2019/10/Ella-Sri-Lanka-8-Fantastic-things-to-do-in-Ella-Sri-Lanka.jpg",
  },
  {
    name: "Galle",
    description: "Historic Dutch fort and seaside charm.",
    image:
      "https://theportuguesetraveler.com/wp-content/uploads/2024/11/galle-fort-city-sri-lanka-drone-5.jpg.webp",
  },
  {
    name: "Yala",
    description: "Wild safari adventures.",
    image:
      "https://www.andbeyond.com/wp-content/uploads/sites/5/sri-lanka-leopard-asian.jpg",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah Mitchell",
    location: "Australia",
    rating: 5,
    comment:
      "The driver was punctual and very professional. Our family trip to Kandy was smooth and stress-free. Highly recommended!",
    image: "https://i.pravatar.cc/150?u=sarah",
  },
  {
    name: "Hans Müller",
    location: "Germany",
    rating: 5,
    comment:
      "Exceptional service for a great price. The van was spotless and the A/C was perfect for the tropical weather.",
    image: "https://i.pravatar.cc/150?u=hans",
  },
  {
    name: "Priya Sharma",
    location: "India",
    rating: 5,
    comment:
      "We used Primeline for our 7-day round trip. Our driver was like a guide, showing us hidden gems we would have missed.",
    image: "https://i.pravatar.cc/150?u=priya",
  },
  {
    name: "David Wilson",
    location: "UK",
    rating: 4,
    comment:
      "Airport pickup was waiting for us even with a flight delay. Seamless booking process via WhatsApp.",
    image: "https://i.pravatar.cc/150?u=david",
  },
];
