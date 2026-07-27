import talentPick from "../assets/images/projects/talent-pick-home.png";
import authApi from "../assets/images/projects/secure-auth-api.png";

const projects = [
 {
  id: 1,
  title: "Talent Pick",
  subtitle: "Production-Ready Full Stack MERN Job Portal",
  image: talentPick,

  description:
    "A production-ready full-stack job portal connecting recruiters and job seekers with secure authentication, role-based dashboards, resume management, and cloud deployment using Docker, Nginx, and Azure Virtual Machine.",

  highlights: [
    "Production Deployment on Azure VM",
    "Dockerized Application with Nginx",
    "Role-Based Authentication & Authorization",
    "Recruiter & Candidate Dashboards",
    "Resume Upload with Cloudinary",
    "Saved Jobs & Job Applications",
  ],

  techStack: [
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "JWT",
    "Docker",
    "Nginx",
    "Azure VM",
    "Cloudinary",
  ],

  buttons: [
    {
      type: "github",
      label: "Source Code",
      url: "https://github.com/sachinyadav0907/TalentPick",
    },
    {
      type: "live",
      label: "Live Demo",
      url: "https://talentpick.duckdns.org",
    },
    {
      type: "video",
      label: "Demo Video",
      url: "https://youtu.be/nkCCIrpewgQ?si=-TaKK6DIXFsir_3C",
    },
  ],
},

  {
    id: 2,
    title: "Secure Authentication API",
    subtitle: "REST API",
    image: authApi,

    description:
      "Production-ready authentication API featuring JWT, refresh tokens, OTP verification, RBAC, and Swagger documentation.",

    highlights: [
      "JWT Authentication",
      "Refresh Token Rotation",
      "Email OTP Verification",
      "Swagger Documentation",
    ],

    techStack: [
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Swagger",
      "Resend",
    ],

    buttons: [
      {
        type: "github",
        label: "Source Code",
        url: "https://github.com/sachinyadav0907/secure-auth-api",
      },
      {
        type: "swagger",
        label: "API Docs",
        url: "https://secure-auth-api-7mm7.onrender.com/api-docs",
      },
    ],
  },
];

export default projects;
