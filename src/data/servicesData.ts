import {
  Shield,
  Sparkles,
  Wrench,
  Trees,
  Waves,
  Droplet,
  Bug,
  Users,
  GraduationCap,
  ShoppingBag,
  LucideIcon,
} from "lucide-react";
import securityImg from "@/assets/security-service.jpg";
import housekeepingImg from "@/assets/housekeeping-service.jpg";
import electricalImg from "@/assets/electrical-plumbing-service.jpg";
import landscapeImg from "@/assets/landscape-service.jpg";
import poolImg from "@/assets/pool-service.jpg";
import stpImg from "@/assets/stp-wtp-service.jpg";
import pestImg from "@/assets/pest-control-service.jpg";
import labourImg from "@/assets/labour-contract-service.jpg";
import trainingImg from "@/assets/training-service.jpg";
import materialsImg from "@/assets/housekeeping-materials-service.jpg";

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
  details: string[];
}

export const servicesData: Service[] = [
  {
    icon: Shield,
    title: "Security Services",
    description: "Professional security personnel and monitoring systems to protect your premises 24/7.",
    image: securityImg,
    details: [
      "24/7 Security Guard Services",
      "CCTV Surveillance & Monitoring",
      "Access Control Systems",
      "Fire & Safety Management",
      "Emergency Response Teams",
      "Security Audits & Risk Assessment",
      "Trained & Licensed Personnel",
      "Regular Patrol Services",
      "Visitor Management Systems",
      "Incident Reporting & Documentation"
    ]
  },
  {
    icon: Sparkles,
    title: "Housekeeping & Cleaning",
    description: "Comprehensive cleaning solutions to maintain pristine and hygienic environments.",
    image: housekeepingImg,
    details: [
      "Daily Office & Commercial Cleaning",
      "Deep Cleaning Services",
      "Floor Care & Maintenance",
      "Washroom Sanitization",
      "Window & Facade Cleaning",
      "Carpet & Upholstery Cleaning",
      "Waste Management",
      "Eco-Friendly Cleaning Products",
      "Trained Housekeeping Staff",
      "Customized Cleaning Schedules"
    ]
  },
  {
    icon: Wrench,
    title: "Electrical & Plumbing",
    description: "Expert maintenance and repair services for all your electrical and plumbing needs.",
    image: electricalImg,
    details: [
      "Electrical Installation & Repairs",
      "Plumbing Maintenance & Repairs",
      "Emergency Breakdown Services",
      "Preventive Maintenance Programs",
      "Water Supply System Management",
      "Drainage System Maintenance",
      "Lighting Solutions",
      "Power Backup Systems",
      "Safety Inspections",
      "Energy Efficiency Upgrades"
    ]
  },
  {
    icon: Trees,
    title: "Landscape & Gardening",
    description: "Professional landscaping services to create and maintain beautiful outdoor spaces.",
    image: landscapeImg,
    details: [
      "Landscape Design & Development",
      "Garden Maintenance",
      "Lawn Care & Mowing",
      "Plant Selection & Installation",
      "Seasonal Flower Displays",
      "Tree Pruning & Care",
      "Irrigation System Management",
      "Fertilization & Pest Control",
      "Hedge Trimming & Topiary",
      "Outdoor Feature Installation"
    ]
  },
  {
    icon: Waves,
    title: "Swimming Pool Operations",
    description: "Complete pool management including cleaning, maintenance, and chemical balancing.",
    image: poolImg,
    details: [
      "Pool Cleaning & Maintenance",
      "Water Quality Testing",
      "Chemical Treatment & Balancing",
      "Filter System Maintenance",
      "Pool Equipment Repairs",
      "Pump & Motor Services",
      "Pool Deck Cleaning",
      "Safety Equipment Management",
      "Regular Water Circulation",
      "Certified Pool Operators"
    ]
  },
  {
    icon: Droplet,
    title: "STP/WTP Operations",
    description: "Sewage and water treatment plant operations and maintenance for optimal performance.",
    image: stpImg,
    details: [
      "Sewage Treatment Plant Operations",
      "Water Treatment Plant Management",
      "Regular Quality Testing",
      "Equipment Maintenance",
      "Sludge Management",
      "Effluent Treatment",
      "Compliance with Environmental Norms",
      "24/7 Monitoring",
      "Emergency Response",
      "Technical Support & Training"
    ]
  },
  {
    icon: Bug,
    title: "Pest Control",
    description: "Effective pest management solutions to keep your facility safe and pest-free.",
    image: pestImg,
    details: [
      "Integrated Pest Management",
      "Rodent Control Services",
      "Termite Treatment & Protection",
      "Cockroach Extermination",
      "Mosquito Control",
      "Bed Bug Treatment",
      "Pre & Post-Construction Treatment",
      "Safe & Eco-Friendly Solutions",
      "Regular Monitoring & Prevention",
      "Certified Pest Control Technicians"
    ]
  },
  {
    icon: Users,
    title: "Labour Contract",
    description: "Skilled workforce solutions tailored to your operational requirements.",
    image: labourImg,
    details: [
      "Skilled & Unskilled Workforce",
      "Contract Labour Management",
      "Manpower Planning & Deployment",
      "Compliance with Labour Laws",
      "Payroll Management",
      "Training & Development",
      "Performance Monitoring",
      "Statutory Compliance",
      "Employee Welfare Programs",
      "Flexible Staffing Solutions"
    ]
  },
  {
    icon: GraduationCap,
    title: "Training & Skill Development",
    description: "Comprehensive training programs to enhance workforce capabilities and efficiency.",
    image: trainingImg,
    details: [
      "Housekeeping Training Programs",
      "Security Personnel Training",
      "Safety & First Aid Training",
      "Soft Skills Development",
      "Technical Skills Training",
      "Customer Service Excellence",
      "Quality Standards Training",
      "Equipment Handling Training",
      "Leadership Development",
      "Continuous Learning Programs"
    ]
  },
  {
    icon: ShoppingBag,
    title: "Housekeeping Materials",
    description: "Quality housekeeping supplies and materials for all your cleaning needs.",
    image: materialsImg,
    details: [
      "Professional Cleaning Equipment",
      "Eco-Friendly Cleaning Products",
      "Janitorial Supplies",
      "Safety & Protective Equipment",
      "Hygiene Products",
      "Waste Management Solutions",
      "Floor Care Products",
      "Restroom Supplies",
      "Quality Assured Materials",
      "Bulk Supply Options"
    ]
  },
];
