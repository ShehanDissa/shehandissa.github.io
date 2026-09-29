import fixioImg from '../assets/projects/fixio.png';
import ticketingImg from '../assets/projects/ticketing.png';
import alvaradoImg from '../assets/projects/alvarado.png';
import currencyImg from '../assets/projects/currency.png';
import estateImg from '../assets/projects/estate.png';
import foodQueueImg from '../assets/projects/food_queue.png';
import sportsFusionImg from '../assets/projects/sports_fusion.png';

export const projects = [
  {
    id: "fixio",
    title: "FIXIO - Appliance Repair & Service Platform",
    category: "Full-Stack & UI/UX",
    role: "Lead UI/UX Designer & Full-Stack Developer",
    tools: ["Figma", "React", "Node.js", "Tailwind CSS"],
    focus: "Smart home repair booking & dispatch management ecosystem",
    image: fixioImg,
    problem: "Homeowners struggle to find verified appliance technicians with transparent booking, real-time dispatch tracking, and upfront pricing.",
    solution: "Architected a complete service design in Figma and built a responsive React platform enabling live technician dispatch, service scheduling, and instant quotes.",
    process: [
      {
        step: "01. Figma Design & Component System",
        description: "Created comprehensive high-fidelity wireframes, interactive user flows, and design tokens for mobile and desktop screens."
      },
      {
        step: "02. Frontend Development & Map Integration",
        description: "Implemented a modern responsive UI in React with Tailwind CSS, connecting live location trackers and status badges."
      },
      {
        step: "03. Backend Booking Engine",
        description: "Developed RESTful service endpoints handling booking scheduling, user authentication, and order status updates."
      }
    ],
    outcome: "Delivered an end-to-end service marketplace interface that reduced booking completion time from 10 minutes to under 2 minutes.",
    accentColor: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
    brandColor: "#6366f1",
    githubLink: "https://github.com/KayVee78/Fixio.git",
    figmaLink: "https://www.figma.com/design/20ALP457pN1VOXOiAzoZsC/FIXIO?m=auto&t=wYECpmB80n1bKUq3-6"
  },
  {
    id: "alvarado-enterprises",
    title: "Alvarado Enterprises Portal",
    category: "UI/UX Design",
    role: "UI/UX Designer",
    tools: ["Figma", "Design Systems", "Prototyping", "Wireframing"],
    focus: "Modern corporate web portal & design system",
    image: alvaradoImg,
    problem: "Corporate clients required an updated digital visual identity, unified component library, and streamlined service consultation flows.",
    solution: "Designed high-fidelity component libraries, interactive user journey prototypes, and responsive desktop/mobile page templates in Figma.",
    process: [
      {
        step: "01. User Research & Wireframing",
        description: "Analyzed corporate target demographics and drafted low-fidelity wireframes focused on content hierarchy."
      },
      {
        step: "02. Design System & Token Setup",
        description: "Established color palettes, typography scales, card layouts, and re-usable interactive UI components in Figma."
      },
      {
        step: "03. High-Fidelity Prototype",
        description: "Constructed clickable interactive prototypes simulating client onboarding, service packages, and contact requests."
      }
    ],
    outcome: "Created a cohesive corporate design system adopted for client web portals and branding assets.",
    accentColor: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
    brandColor: "#3b82f6",
    figmaLink: "https://www.figma.com/design/nEHL1lLe1PbPLE9xw4XxE2/Alvarado-Enterprises?m=auto&t=1A4mChXHbomkOu9d-6"
  },
  {
    id: "ticketing-system",
    title: "Real-Time Ticketing System",
    category: "Development",
    role: "Full-Stack Developer & UI/UX Designer",
    tools: ["React", "Spring Boot", "Java Threads", "MySQL"],
    focus: "Multi-threaded ticket booking simulation dashboard",
    image: ticketingImg,
    problem: "Simulating high-concurrency ticket purchasing and release operations in real-time often leads to race conditions, double-booking errors, and slow dashboard synchronizations.",
    solution: "Designed a multi-threaded ticket pool engine using Java synchronization models, exposed via REST APIs, and integrated with a React-based monitoring dashboard showing live thread operations.",
    process: [
      {
        step: "01. Concurrency Flow Mapping",
        description: "Mapped customer and vendor threads, defining lock mechanisms to ensure atomic additions/deletions from the shared ticket pool."
      },
      {
        step: "02. Dashboard Wireframing",
        description: "Created interface layouts in Figma to visualize ticket pool levels, thread activities, and configuration panels in a unified dashboard."
      },
      {
        step: "03. State & CSS Integration",
        description: "Developed modular React views utilizing server updates, styled with custom glassmorphism components."
      }
    ],
    outcome: "Built a fully synchronized transaction simulator handling concurrent operations with zero collisions, displaying live data updates in under 50ms.",
    accentColor: "linear-gradient(135deg, #8b5cf6 0%, #d946ef 100%)",
    brandColor: "#8b5cf6",
    githubLink: "https://github.com/ShehanDissa/Real-Time-Ticketing-System.git"
  },
  {
    id: "currency-converter",
    title: "Currency Converter Suite",
    category: "Development",
    role: "Full-Stack Developer & Designer",
    tools: ["React", "Spring Boot", "REST APIs", "Tailwind CSS"],
    focus: "Real-time exchange rate visualizer and calculator",
    image: currencyImg,
    problem: "Existing currency tools are frequently slow, plagued by cluttered designs, and make redundant external API queries that delay conversion calculations.",
    solution: "Developed a clean conversion interface in React paired with a Spring Boot backend featuring exchange rate caching layers.",
    process: [
      {
        step: "01. Visual Layout Exploration",
        description: "Explored interface layouts focused on minimal input flows, placing the calculator at the visual core with secondary exchange panels."
      },
      {
        step: "02. Backend Caching Logic",
        description: "Implemented server-side API rate caching to limit external network fetch calls and ensure rapid conversion calculations."
      },
      {
        step: "03. Frontend UI Styling",
        description: "Built the responsive converter grid in React with custom inputs, hover states, and dynamic conversion details."
      }
    ],
    outcome: "Reduced exchange API load by caching rate updates, achieving conversion response times under 40ms.",
    accentColor: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)",
    brandColor: "#06b6d4",
    githubLink: "https://github.com/ShehanDissa/CurrencyConverterFrontEnd.git",
    githubBackendLink: "https://github.com/ShehanDissa/CurrencyConverterBackEnd.git"
  },
  {
    id: "estate-agent-app",
    title: "Estate Agent Property Finder",
    category: "Development",
    role: "Frontend Developer & UI Designer",
    tools: ["React", "JavaScript", "CSS Grid", "REST APIs"],
    focus: "Interactive property search & filtering application",
    image: estateImg,
    problem: "Home buyers and renters need fast property filtering with intuitive bookmarking and detailed specifications without refreshing.",
    solution: "Built a responsive single-page web app in React allowing instant filtering by price, type, location, and bedroom count with quick-view modal dialogs.",
    process: [
      {
        step: "01. UI Wireframing & Layout",
        description: "Designed responsive property card layouts featuring hover zoom animations, price tags, and structured meta details."
      },
      {
        step: "02. Dynamic Filtering Logic",
        description: "Engineered multi-parameter client filtering algorithms handling price ranges, location keywords, and property types."
      },
      {
        step: "03. Modal & State Management",
        description: "Constructed detailed property modal views with floorplans, interactive maps, and favorite list management."
      }
    ],
    outcome: "Delivered a lightweight estate search tool with instant filtering feedback under 20ms.",
    accentColor: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
    brandColor: "#f59e0b",
    githubLink: "https://github.com/ShehanDissa/Estate-Agent-App.git"
  },
  {
    id: "food-queue",
    title: "Food Queue Management System",
    category: "Development",
    role: "Software Developer & GUI Designer",
    tools: ["Core Java", "JavaFX", "Object-Oriented Design"],
    focus: "Queue scheduling system for canteens",
    image: foodQueueImg,
    problem: "Canteen operators struggled to manage food order queues during peak hours, resulting in unequal queue lengths and processing delays.",
    solution: "A Java program using circular queue data structures, complete with a graphical JavaFX GUI showing queue indicators, customer positions, and order details.",
    process: [
      {
        step: "01. Data Structures Definition",
        description: "Designed queue models with array structures, implementing validations for overflow, underflow, and item swapping."
      },
      {
        step: "02. CLI & GUI Integration",
        description: "Developed standard CLI control options paired with a visual JavaFX dashboard that updates client queue nodes."
      }
    ],
    outcome: "Created a robust scheduling solution that balanced client loads and improved canteen order throughput.",
    accentColor: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
    brandColor: "#10b981",
    githubLink: "https://github.com/ShehanDissa/FoodQueueManagement-Java.git"
  },
  {
    id: "sports-fusion",
    title: "Sports-Fusion E-Commerce",
    category: "UI/UX & Development",
    role: "UI/UX Designer & Web Developer",
    tools: ["HTML5", "CSS3 / Variables", "Figma", "Vanilla JS"],
    focus: "Storefront catalog layout and interface prototyping",
    image: sportsFusionImg,
    problem: "Athletic gear catalogs often suffer from complex checkout steps and rigid grid layouts that degrade on mobile screens.",
    solution: "Designed and developed a sports apparel store layout using modern CSS layouts (flex, grid) and micro-interactions.",
    process: [
      {
        step: "01. Figma Prototyping",
        description: "Created high-fidelity mobile and desktop screens, setting up typography systems and product card structures."
      },
      {
        step: "02. Responsive CSS Layouts",
        description: "Coded product listings using CSS grids and created smooth slide-in navigation panels for mobile users."
      }
    ],
    outcome: "Created a clean storefront layout maintaining consistent, responsive typography down to 320px viewport width.",
    accentColor: "linear-gradient(135deg, #ef4444 0%, #f97316 100%)",
    brandColor: "#ef4444",
    githubLink: "https://github.com/ShehanDissa/Sports-Fusion.git"
  }
];
