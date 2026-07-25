import React from "react";
import img1 from "../attachments/merosanjal.png";
import img2 from "../attachments/auction.png";
// import img3 from "../attachments/nepshow.png";
import img4 from "../attachments/converter.png";
import img5 from "../attachments/todoapp.png";
import img6 from "../attachments/timely.png";
import img7 from "../attachments/index.png";
import img8 from "../attachments/portfolio.png";
import img9 from "../attachments/company.png";
import img10 from "../attachments/coffeehub.png";
import img11 from "../attachments/jobseeker1.png";
import img12 from "../attachments/laligurans.png";
import img13 from "../attachments/horizon.png";
import img14 from "../attachments/radison.png";
import img15 from "../attachments/avm.png";
import img16 from "../attachments/resort.png";
import img17 from "../attachments/brandforless.png";
import img18 from "../attachments/nepatech.png";
import img19 from "../attachments/navyantech.png";
import img20 from "../attachments/thesrkuniversity.png";

function ProjectsAlternate() {
  const projects = [
    // {
    //     title: "Product Delivery System",
    //     client: "SendTo.com",
    //     description: "Taking your goods to last mile. Coming Soon...",
    //     image: "https://cdn.prod.website-files.com/6242d4e4cef98e13662b498e/67f99ce0de6f16c30326eb63_6494096a66becae9b854b670_MicrosoftTeams-image%2520(56).png",
    //     tech: ["React.js", "Node.js", "Express", "MySql", "Tailwind CSS"],
    //     link: "#"
    // },
    // {
    //     title: "E-commerce for Shoopkeepers",
    //     client: "Pasale",
    //     description: "Coming Soon...",
    //     image: "https://img.freepik.com/premium-photo/happy-asian-male-shopkeeper_8595-3272.jpg",
    //     tech: ["Next.js", "TypeScript", "MySql/Prisma", "Tailwind CSS"],
    //     link: "#"
    // },
    // {
    //     title: "Tours & Travels",
    //     client: "Touvel.com",
    //     description: "Coming Soon...",
    //     image: "https://travelogyindia.b-cdn.net/storage/app/article/600/best-time-to-visit-andaman-nicobar-thumb.jpg",
    //     tech: ["React.js", "Node.js", "Express", "MySql", "Tailwind CSS"],
    //     link: "#"
    // },
    // {
    //     title: "E-commerce for Fresh Fruits & Vegitables",
    //     client: "Frutable",
    //     description: "Coming Soon...",
    //     image: "https://images.pexels.com/photos/3650647/pexels-photo-3650647.jpeg?auto=compress&cs=tinysrgb&w=600",
    //     tech: ["React.js", "Node.js", "Express", "MySql", "Tailwind CSS"],
    //     link: "#"
    // },
    {
      title: "Electronic E-commerce Website",
      client: "NepaTech Electronics",
      description: "Coming Soon...",
      image: img18,
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      link: "https://thenepatech.vercel.app",
    },
    {
      title: "Clothing E-commerce Website",
      client: "Brand for Less",
      description: "Coming Soon...",
      image: img17,
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      link: "https://brandforless.vercel.app",
    },
    {
      title: "Resort Website",
      client: "Mayadevi Resort",
      description: "Coming Soon...",
      image: img16,
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      link: "https://newluxuryresort.vercel.app",
    },
    {
      title: "E-commerce for Nature",
      client: "New Laligurans Nursery",
      description: "Coming Soon...",
      image: img12,
      tech: ["Next.js", "TypeScript", "mongodb", "Tailwind CSS"],
      link: "https://newlaliguransnursery.vercel.app",
    },
    {
      title: "School Website",
      client: "Horizon English Boarding School",
      description: "Coming Soon...",
      image: img13,
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      link: "https://horizonebhss.vercel.app",
    },
    {
      title: "Restaurant Landing Page",
      client: "Radison Restaurant and Party Palace",
      description: "Coming Soon...",
      image: img14,
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      link: "https://radisonrestaurant.vercel.app",
    },
    {
      title: "School Website",
      client: "Shree Annapurna Vidhya Mandir Secondary School",
      description: "Coming Soon...",
      image: img15,
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      link: "https://shreeavmss.vercel.app",
    },
        {
      title: "University Management System",
      client: "SRK University",
      description:"The SRK University empowers learners with online courses, entrepreneurship programs, and affiliate packages like SRK Pro, Lite, Premium, and Basic.",
      image: img20,
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "Firebase"],
      link: "https://thesrkuniversity.com",
    },
    //     {
    //   title: "File Sharing Platform",
    //   client: "Doclock App",
    //   description: "Coming Soon...",
    //   image: img21,
    //   tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    //   link: "https://doclockapp.app",
    // },
        {
      title: "Ecommerce Website",
      client: "Navyan Tech - Navyantra",
      description:
          "NavyanTech is your trusted computer and laptop store in Nepal. We provide high-quality laptops, accessories, and expert repair services at affordable prices.",
      image: img19,
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      link: "https://navyantech.com",
    },
    {
      title: "Online Job Portal",
      client: "JobSeeker",
      description:
        "Website that allows user to find the suitable jobs they are looking for and let them apply by submitting their information the detailed information.",
      image: img11,
      tech: ["React.js", "Node.js", "Express", "MySql", "Tailwind CSS"],
      link: "https://github.com/gauravkarki0927/jobseeker",
    },
    {
      title: "Shop Portfolio Website",
      client: "Coffee Hub",
      description:
        "Website that can showcase the detailed information about your hotel and resturant letting many people around the world knows about the works you do.",
      image: img10,
      tech: ["React.js", "JavaScript", "Tailwind CSS"],
      link: "https://yourcoffeehub.netlify.app/",
    },
    {
      title: "Company Profile Website",
      client: "Sunshine Technology",
      description:
        "Website that helps user to visit your company profile and know what your company is about, its service and platform it is related to.",
      image: img9,
      tech: ["React.js", "JavaScript", "Tailwind CSS"],
      link: "https://sunshinetech.netlify.app/",
    },
    {
      title: "User Portfolio Website",
      client: "Clients ABC",
      description:
        "Website that helps people all over the world to find you. You can convince people by not speaking to them but by showing them what you are and what you can do.",
      image: img8,
      tech: ["React.js", "JavaScript", "Tailwind CSS"],
      link: "https://userprofolio.netlify.app/",
    },
    {
      title: "E-Governance Website",
      client: "Mero Sanjal",
      description:
        "Website that helps citizens to fill up their forms and request for help to their respective ward committee from home.",
      image: img1,
      tech: ["React.js", "Node.js", "Express", "MySql", "Tailwind CSS"],
      link: "https://merosanjal.netlify.app/",
    },
    {
      title: "Online Auction System",
      client: "MyAuction",
      description:
        "Product listing platform with advanced search, quality management, and place bids and win your products.",
      image: img2,
      tech: [
        "React.js",
        "Node.js",
        "Express",
        "MySql",
        "Tailwind CSS",
        "Esewa",
      ],
      link: "https://github.com/gauravkarki0927/myauction",
    },
    // {
    //   title: "Movies and Entertainment",
    //   client: "NepShow",
    //   description:
    //     "Domestic Movies and series listed with high defination audio and video just like Netflix and Amazon Prime",
    //   image: img3,
    //   tech: ["React.js", "Node.js", "Tailwind CSS"],
    //   link: "https://nepshow.netlify.app/",
    // },
    {
      title: "Temperature Converter",
      client: "Frontend Practice",
      description:
        "A simple and responsive web application built with React and styled using Tailwind CSS. This tool allows users to convert temperatures between Celsius, Fahrenheit, and Kelvin in real-time.",
      image: img4,
      tech: ["React.js", "Tailwindcss"],
      link: "https://cfkconv.netlify.app/",
    },
    {
      title: "Simple Project",
      client: "TODO Application",
      description:
        "A functional and elegant To-Do List App created using React and Tailwind CSS, designed to help users manage daily tasks efficiently with a clean and intuitive interface.",
      image: img5,
      tech: ["React.js", "Tailwind CSS"],
      link: "https://mytododapp.netlify.app/",
    },
    {
      title: "E-Commerce Platform",
      client: "Timely - Shop your watch",
      description:
        "Complete e-commerce solution with inventory management, payment processing, and analytics dashboard.",
      image: img6,
      tech: ["PHP", "Bootstrap", "MySQL", "Esewa"],
      link: "https://github.com/gauravkarki0927/timely",
    },
    {
      title: "Real Estate Platform",
      client: "FindRoom Rental Application",
      description:
        "Rooms or flat listing platform with advanced search, quality management, and accurate information.",
      image: img7,
      tech: [
        "PHP",
        "HTML",
        "CSS",
        "MySQL",
        "JQuery",
        "eSewa",
        "KhaltiPay",
        "Paypal",
      ],
      link: "https://github.com/gauravkarki0927/findroom",
    },
  ];

  return (
    <div
      id="projects"
      className="min-h-screen px-4 sm:px-6 md:px-32 lg:px-40 xl:px-69 py-16 sm:py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 lg:text-left">
          <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-bold text-blue-600">
            My Projects
          </h2>
          <p className="text-base sm:text-lg md:text-lg lg:text-xl text-gray-600 mt-2">
            Each project has its unique way of development
          </p>
        </div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row items-center gap-8 md:gap-12 ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className="flex-1 overflow-hidden rounded-2xl shadow-lg group">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-72 object-cover transform transition-transform duration-500 ease-in-out group-hover:scale-105 group-hover:rotate-1 group-hover:shadow-2xl"
                />
              </div>

              {/* Details */}
              <div className="flex-1 space-y-3">
                <div className="text-indigo-600 font-semibold text-sm sm:text-base">
                  {project.client}
                </div>
                <h3 className="text-xl sm:text-2xl md:text-2xl lg:text-3xl font-bold text-gray-900">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base md:text-base lg:text-base leading-relaxed">
                  {project.description}
                </p>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-2 mt-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-indigo-50 text-indigo-800 px-3 py-1 rounded-full text-xs sm:text-sm md:text-sm lg:text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Link button */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block bg-gray-900 hover:bg-gray-950 text-white px-4 sm:px-5 py-2 rounded transition text-sm sm:text-base"
                >
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProjectsAlternate;
