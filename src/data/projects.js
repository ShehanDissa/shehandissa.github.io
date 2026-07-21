export const projects = [
  {
    id: "ticketing-system",
    title: "Real-Time Ticketing System",
    role: "Full-Stack Developer & UI/UX Designer",
    tools: ["React", "Spring Boot", "MySQL", "CSS Variables"],
    focus: "Multi-threaded ticket booking simulation dashboard",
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
        description: "Developed modular React views utilizing SSE/WebSockets for server-side updates, styled with custom glassmorphism components."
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
    role: "Frontend Developer & Designer",
    tools: ["React", "Spring Boot", "REST APIs", "Tailwind CSS"],
    focus: "Real-time exchange rate visualizer and calculator",
    problem: "Existing currency tools are frequently slow, plagued by cluttered designs, and make redundant external API queries that delay conversion calculations.",
    solution: "Developed a clean conversion interface that queries a Spring Boot backend, utilizing caching layers for exchange rates, and displays charts on rate trends.",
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
    githubLink: "https://github.com/ShehanDissa/CurrencyConverterFrontEnd.git"
  },
  {
    id: "food-queue",
    title: "Food Queue Management",
    role: "Software Developer & GUI Designer",
    tools: ["Core Java", "JavaFX", "Object-Oriented Design"],
    focus: "Queue scheduling system for canteens",
    problem: "Canteen operators struggled to manage food order queues during peak hours, resulting in unequal queue lengths and processing delays.",
    solution: "A Java program using circular queue data structures, complete with a graphical GUI showing queue indicators, customer positions, and order details.",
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
    githubLink: "https://github.com/ShehanDissa/FoodQueueManagement-Java"
  },
  {
    id: "sports-fusion",
    title: "Sports-Fusion E-Commerce",
    role: "UI/UX Designer & Web Developer",
    tools: ["HTML5", "CSS3 / Variables", "Figma", "Vanilla JS"],
    focus: "Storefront catalog layout and interface prototyping",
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
    accentColor: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)",
    brandColor: "#f59e0b",
    githubLink: "https://github.com/ShehanDissa/Sports-Fusion"
  }
];
