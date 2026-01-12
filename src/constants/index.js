import { image, link, title } from "framer-motion/client";
import project1 from "../assets/projects/project-1.png";
import project2 from "../assets/projects/project-2.png";
import project3 from "../assets/projects/project-3.png";
import project4 from "../assets/projects/project-4.png";
import project5 from "../assets/projects/project-5.png";
import project6 from "../assets/projects/project-6.png";
import project7 from "../assets/projects/project-7.png";
import project8 from "../assets/projects/project-8.png";
import project9 from "../assets/projects/project-9.png";
import project10 from "../assets/projects/project-10.png";
import project11 from "../assets/projects/project-11.png";
import project12 from "../assets/projects/project-12.png";
import project13 from "../assets/projects/project-13.png";






export const ABOUT_TEXT = `I am passionate about crafting visually captivating and intuitive user interface that not only meet but exceed user expectations. As a dedicated frontend developer with 1.5+ years of experience, Passionate MERN Stack Developer with expertise in building scalable, full-stack web applications using MongoDB, Express.js, React.js, and Node.js. Skilled in developing dynamic, responsive, and high-performance applications with a strong focus on clean architecture, API integration, and state management. I have a proven  tract record of building scalable and maintainable web application,leveraging modern JavaScript libraries and tools. I am always on the lookout for emerging technologies and best practices to enhance my skills and contribute more effectively to my team and excited about the opportunity to partner with forward-thinking organizations that aim to create exceptional digital experience. I am commited to aligning my work with your companys goals, driving projects that not only delight users but also contribute to the success of the bussiness.`
export const EXPERIENCES = [
  {
    year: "Jan 2024 - Oct 2024",
    role: "MERN-Stack Developer-Intern",
    company: "Sumago Infotech Pvt Ltd (Nashik)",
    description: `Developed full-stack web applications using MongoDB, Express.js, React.js, and Node.js.

                Built RESTful APIs using Node.js and Express.js for CRUD operations.

                Designed responsive user interfaces using React functional components and hooks.

                Implemented form handling, validation, and state management in React.

                Integrated frontend with backend APIs using Axios.

                Worked with MongoDB for data modeling and database operations.`,
    technologies: ["React.js", "ES6+", "JavaScript", "Node.js", "Express.js", "MongoDB", "Postman", "Firebase"],
  },
  {
    year: "Sept 2022 - June 2023",
    role: "Associate Consultant",
    company: "Atos Syntel Pvt Ltd (Pune)",
    description: `Developed reusable and responsive UI components using React functional components.

                  Implemented form handling and validations using controlled components.

                  Integrated backend REST APIs using Axios for data fetch and submission.

                  Managed component state using React Hooks (useState, useEffect).

                  Fixed UI bugs and improved application usability based on feedback.`,
    technologies: ["React.js", "Javascript", "HTML5", "CSS3", "REST APIs", "JIRA", "POSTMAN", "SQL"]

  },
];

export const PROJECTS = [
  {
    title: "Education Website",
    image: project1,
    description:
      "Developed a dynamic educational website using React.js, featuring interactive course content and a responsive user interface.  Implemented a contact form that sends user inquiries directly to email using an email key-based integration. Ensured optimized performance and a user-friendly experience. Ensured smooth navigation with React Router and optimized performance for a seamless user experience.",
    technologies: ["React", "Email Integration", "Bootstrap"],
    link: "https://educationalwebsite01.netlify.app/",
  },
  {
    title: "Restaurant App using MERN",
    image: project2,
    description:
      "A full-stack restaurant application built using the MERN (MongoDB, Express, React.js, Node.js) stack, designed for seamless food ordering, reservations, and management,  Dynamic menu with categories, pricing, and images, Users can book tables in advance with date & time selection.  Sends user inquiries to email using an email key",
    technologies: ["React.js", "MongoDB", "Node.js", "Express.js"],
    link: "https://restaurant-frontend-lac.vercel.app"
  },
  {
    title: "Employee Management System",
    image: project3,
    description:
      "Implemented Create, Read, Update, and Delete (CRUD) operations, enabling seamless management and maintenance of employee records via intuitive user interfaces and dedicated backend routes.Built secure user authentication (Sign-up/Login) utilizing to manage access, ensuring only authorized personnel can view or modify sensitive employee data. ",
    technologies: ["React.js, MongoDB, Express.js, Node"],
    link: "https://crud-frontend-seven-zeta.vercel.app"
  },
  {
    title: "Chat Room",
    image: project4,
    description:
      "Developed a real-time chat application using React.js for the front-end interface and Node.js/Express with Socket.IO for establishing persistent, bidirectional communication.support instant message transmission and reception across multiple connected clients using WebSockets, demonstrating expertise in event-driven architecture.",
    technologies: ["React, socket.io,node, express"],
    link: "https://chat-client-eta-one.vercel.app"
  },
  {
    title: "CRUD OPERATION (Internal Storage)",
    image: project5,
    description:
      "An interactive Employee Management System developed using HTML, CSS, and JavaScript that enables users to manage employee records efficiently. The system allows users to add, view, edit, and delete employee details such as Employee name, Emp email, Emp destination, Emp salary, Emp email, Emp Education, Emp Address, Emp Joining Date and contact information. Implemented local (internal) storage to persist employee data within the browser, ensuring records remain available even after page refresh. Designed a responsive, user-friendly interface with dynamic updates for smooth CRUD operations.",
    technologies: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    link:"https://crud-operation-eosin-one.vercel.app"
  },
  {
    title: "Ice-Cream Website",
    image: project6,
    description: "A visually engaging Ice Cream Website built using HTML, CSS, JavaScript, and GSAP animations to deliver an interactive and smooth user experience. The website showcases different ice cream flavors and sections with modern UI design and animated transitions. Implemented GSAP animations for scroll effects, hover interactions, and page elements to enhance user engagement, along with a fully responsive layout optimized for all screen sizes.",
    technologies: ["HTML5", "CSS3", "JavaScript", "GSAP"],
    link: "https://icream-wala.vercel.app"
  },
  {
    title: "Blog App",
    image: project7,
    description: "A full-featured Blog/Product Management Application built using React.js and Firebase that supports user log in, add new product/blog items with details such as title, short description, detailed description, price, and image, and edit or delete their own entries. The application uses Firebase Authentication for user login and Firebase Firestore & Storage to store product data and images",
    technologies: ["HTML5", "CSS3", "javaScript", "FireBase"],
    link: "https://blog-app-ten-vert.vercel.app"
  },
  {
    title: "Ai Chat-Bot",
    image: project8,
    description:
      "A next-gen AI chatbot designed for seamless conversations, powerful image processing, and creative image generation. Users can upload images for analysis, generate stunning AI-powered visuals, and engage in smart, human-like chat interactions—all in one intuitive platform. Whether it’s answering queries, creating art, or enhancing user engagement, this AI assistant is built to deliver an interactive and immersive experience.",
    technologies: ["React", "Javascript", "Context", "Api's"],
    link: "https://aibotproject.netlify.app"
  },
  {
    title: "Food Delivery",
    image: project9,
    description:
      "Designed and implemented an end-to-end ordering system, focusing on key features: secure Login/Sign-Up, dynamic Add to Cart functionality,Developed advanced search and filtering logic that allows users to segment menu items by cuisine, dietary needs.the application using a mobile-first, responsive design philosophy, leveraging fluid layouts and optimized assets to guarantee a consistent, high-performance UI across diverse screen sizes and resolutions.",
    technologies: ["React, MongoDB, Node, Express"],
    link: "https://food-delivery-pearl-iota.vercel.app"

  },
  {
    title: "Shopping Website",
    image: project10,
    description: "This project is a fully functional shopping website built using React.js, designed to provide a smooth and interactive online shopping experience. The application allows users to sign up and log in, browse products across multiple categories, and manage their shopping cart efficiently.Users can explore products categorized by Men, Women, and Kids, along with sub-categories such as Topwear, Bottomwear, and Winterwear. Each product includes size selection before adding it to the cart. The cart system allows users to review selected items and place orders, with the ability to check order details.",
    technologies: ["HTML5", "tailwind", "React.Js", "Toastify"],
    link: "https://shopping-app-phi-dun.vercel.app"
  },
  {
    title: "Wheather App",
    image: project11,
    description: "A responsive Weather Application built using HTML, CSS, and JavaScript that allows users to check real-time weather information for any city. The application fetches live data from a public weather API and displays key details such as temperature, humidity, wind speed, and weather conditions. It includes a city-based search feature, proper error handling for invalid inputs, and a clean, user-friendly interface optimized for both desktop and mobile devices.",
    technologies: ["HTML5", "CSS3", "JavaScript(Fetch API)"],
    link: "https://weather-app-three-mu-45.vercel.app"
  },
  {
    title: "To-Do List",
    image: project12,
    description: "A user-friendly To-Do List Application developed using HTML, CSS, and JavaScript that helps users organize and manage daily tasks efficiently. The application allows users to add, edit, delete, and mark tasks as completed, with changes updated dynamically without page reloads. Implemented local storage to persist tasks even after refreshing the browser and designed a responsive, intuitive interface for smooth usability across devices",
    technologies: ["HTML5", "CSS3", "JavaScript", "Local Storage"],
    link: "https://to-do-list-gray-chi.vercel.app"
  },
  {
    title: "Quiz App",
    image: project13,
    description: "An interactive Quiz Application developed using HTML, CSS, and JavaScript that allows users to test their knowledge through multiple-choice questions. The app dynamically displays questions, tracks user selections, and calculates the final score in real time.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    link: "https://quiz-app-nine-steel-26.vercel.app"
  },
];
