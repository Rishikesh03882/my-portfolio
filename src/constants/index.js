import { image, link, title } from "framer-motion/client";
import project1 from "../assets/projects/project-1.png";
import project2 from "../assets/projects/project-2.png";
import project3 from "../assets/projects/project-3.png";
import project4 from "../assets/projects/project-4.png";
import project5 from "../assets/projects/project5.png";
import project6 from "../assets/projects/project6.png";




export const ABOUT_TEXT = `I am passionate about crafting visually captivating and intuitive user interface that not only meet but exceed user expectations. As a dedicated frontend developer with 1.5+ years of experience, Passionate MERN Stack Developer with expertise in building scalable, full-stack web applications using MongoDB, Express.js, React.js, and Node.js. Skilled in developing dynamic, responsive, and high-performance applications with a strong focus on clean architecture, API integration, and state management. I have a proven  tract record of building scalable and maintainable web application,leveraging modern JavaScript libraries and tools. I am always on the lookout for emerging technologies and best practices to enhance my skills and contribute more effectively to my team and excited about the opportunity to partner with forward-thinking organizations that aim to create exceptional digital experience. I am commited to aligning my work with your companys goals, driving projects that not only delight users but also contribute to the success of the bussiness.`
export const EXPERIENCES = [
  {
    year: "Jan 2024 - Oct 2024",
    role: "MERN-Stack Developer-Intern",
    company: "Sumago Infotech Pvt Ltd (Nashik)",
    description: `Developed and maintained responsive web application using modern JavaScript framework such as React.js. Built RESTful APIs with Express & Node.js, integrating MongoDB (Mongoose ORM). Experienced in RESTful APIs, authentication (JWT, OAuth), database optimization, and cloud deployment (Netlify, Vercel). Adept at writing efficient, reusable code and implementing best practices in security, performance, and UI/UX design. `,
    technologies: ["Javascript", "Bootstrap", "React.js", "Node.js", "mongoDB", "Express.js"],
  },
  {
    year: "Sept 2022 - June 2023",
    role: "Associate Consultant",
    company: "Atos Syntel Pvt Ltd (Pune)",
    description: `Worked as a team member in developing and maintaining web applications using React.js. Implemented unit Testing methodologies like xUnit and Utilized framework like xUnit and Mock Object Framework for mocking dependencies. Collaborated with stakeholders to define project requirements and timelines.`,
    technologies: ["React.js", "HTML5", "CSS3", "MOQ", "Unit Testing", "SQL", "NET"]
  },
];

export const PROJECTS = [
  {
    title: "Education Website",
    image: project2,
    description:
      "Developed a dynamic educational website using React.js, featuring interactive course content and a responsive user interface.  Implemented a contact form that sends user inquiries directly to email using an email key-based integration. Ensured optimized performance and a user-friendly experience. Ensured smooth navigation with React Router and optimized performance for a seamless user experience.",
    technologies: ["React", "Email Integration", "Bootstrap"],
    link: "https://educationalwebsite01.netlify.app/",
  },
  {
    title: "Restaurant App using MERN",
    image: project3,
    description:
      "A full-stack restaurant application built using the MERN (MongoDB, Express, React.js, Node.js) stack, designed for seamless food ordering, reservations, and management,  Dynamic menu with categories, pricing, and images, Users can book tables in advance with date & time selection.  Sends user inquiries to email using an email key",
    technologies: ["React.js", "MongoDB", "Node.js", "Express.js"],
    link:"https://github.com/Rishikesh03882/Restaurant-ui.git"
  },
  {
    title: "Ai Chat-Bot",
    image: project1,
    description:
      "A next-gen AI chatbot designed for seamless conversations, powerful image processing, and creative image generation. Users can upload images for analysis, generate stunning AI-powered visuals, and engage in smart, human-like chat interactions—all in one intuitive platform. Whether it’s answering queries, creating art, or enhancing user engagement, this AI assistant is built to deliver an interactive and immersive experience.",
    technologies: ["React", "Javascript", "Context", "Api's"],
    link: "https://aibotproject.netlify.app/"
  },
  {
    title: "Employee Management System",
    image: project4,
    description:
      "Implemented Create, Read, Update, and Delete (CRUD) operations, enabling seamless management and maintenance of employee records via intuitive user interfaces and dedicated backend routes.Built secure user authentication (Sign-up/Login) utilizing to manage access, ensuring only authorized personnel can view or modify sensitive employee data. ",
    technologies: ["React.js, MongoDB, Express.js, Node"],
    link:"https://github.com/Rishikesh03882/EMS.git"
  },
  {
    title: "Food Delivery",
    image:project5,
    description:
    "Designed and implemented an end-to-end ordering system, focusing on key features: secure Login/Sign-Up, dynamic Add to Cart functionality,Developed advanced search and filtering logic that allows users to segment menu items by cuisine, dietary needs.the application using a mobile-first, responsive design philosophy, leveraging fluid layouts and optimized assets to guarantee a consistent, high-performance UI across diverse screen sizes and resolutions.",
    technologies: ["React, MongoDB, Node, Express"],
    link:"https://github.com/Rishikesh03882/Food_Delivery.git"

  },
  {
    title:"Chat Room",
    image:project6,
    description:
    "Developed a real-time chat application using React.js for the front-end interface and Node.js/Express with Socket.IO for establishing persistent, bidirectional communication.support instant message transmission and reception across multiple connected clients using WebSockets, demonstrating expertise in event-driven architecture.",
    technologies: ["React, socket.io,node, express"],
    link:"https://github.com/Rishikesh03882/Chat-Room.git"
  }



];
