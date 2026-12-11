/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Image imports
import byuMedallionNavy from "./assets/images/byuMedallionNavy.png";
import greenixLogo from "./assets/images/greenix.jpg";
import pageBreakerDemo from "./assets/images/pageBreakerDemo.gif";
import chessScreenshot from "./assets/images/chessScreenshot.png";
import byuDevelopers from "./assets/images/byuDevelopers.png";
import pantryPal from "./assets/images/pantryPal.png";
import sessionRelay from "./assets/images/sessionRelay.png";
import softwareEngineerIcon from "./assets/images/softwareEngineer.png";

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Kaden Bradshaw",
  title: "Hey, I'm Kaden!",
  subTitle: emoji(
    "Computer Science student at Brigham Young University (Bioinformatics emphasis) and software engineer. I build reliable backend systems and tools for AI agents, and I test them thoroughly. Off the clock, I enjoy a good sojourn in the wilderness and some well-timed sarcasm."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1ofFdKF_mqscH8WvXkSObnVvC9kK7Ldlu/view?usp=sharing", // Set to empty to hide the button. this link doesn't need to be replaced to get your resume in the site. Follow the README instructions for that.
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/kdb82",
  linkedin: "https://www.linkedin.com/in/kaden-bradshaw-06988a255",
  gmail: "kdnbradshaw@gmail.com",
  //gitlab: "https://gitlab.com/saadpasta",
  //facebook: "https://www.facebook.com/saad.pasta7",
  //medium: "https://medium.com/@saadpasta",
  //stackoverflow: "https://stackoverflow.com/users/10422806/saad-pasta",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "BACKEND, CLOUD AND AI AGENT ENGINEERING",
  skills: [
    emoji(
      "⚡ Build backend services and data pipelines with Python, FastAPI, Node.js and PostgreSQL"
    ),
    emoji(
      "⚡ Run event-driven systems on AWS (SQS, ECS Fargate, RDS, S3, CloudWatch) with Docker and Terraform"
    ),
    emoji(
      "⚡ Build AI agents and tools: tool calling, MCP servers, retrieval (RAG) and LLM-as-judge evaluation"
    ),
    emoji(
      "⚡ Develop test-first, with CI gates, mutation testing and monitoring (Sentry, Grafana)"
    ),
    emoji("⚡ Turn any web page into a platformer (ask me about Page Breaker)")
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {skillName: "Python", fontAwesomeClassname: "fab fa-python"},
    {skillName: "TypeScript / JavaScript", fontAwesomeClassname: "fab fa-js"},
    {skillName: "React", fontAwesomeClassname: "fab fa-react"},
    {skillName: "Node.js", fontAwesomeClassname: "fab fa-node-js"},
    {skillName: "PostgreSQL / SQL", fontAwesomeClassname: "fas fa-database"},
    {skillName: "AWS", fontAwesomeClassname: "fab fa-aws"},
    {skillName: "Docker", fontAwesomeClassname: "fab fa-docker"},
    {skillName: "Linux", fontAwesomeClassname: "fab fa-linux"},
    {skillName: "GitHub Actions", fontAwesomeClassname: "fab fa-github"},
    {skillName: "Git", fontAwesomeClassname: "fab fa-git-alt"},
    {skillName: "Java", fontAwesomeClassname: "fab fa-java"},
    {skillName: "C++", fontAwesomeClassname: "fas fa-code"}
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Brigham Young University",
      logo: byuMedallionNavy,
      logoPosition: "center", // Optional: center, top, bottom, left, right, or specific like "center top"
      logoScale: 1.2, // Optional: zoom factor for logo within the FIXED circle (e.g., 0.8 = zoomed out, 1.5 = zoomed in, circle size never changes)
      subHeader:
        "Bachelor of Science in Computer Science (Bioinformatics Emphasis)",
      duration: "January 2023 - April 2027 (expected)",
      desc: "GPA 3.8/4.0. Coursework: Agent Engineering, Algorithm Design and Analysis, Data Structures, Systems Programming, Computational Linear Algebra, QA/DevOps.",
      descBullets: [
        "Projects in AI agents, backend services, DevOps and bioinformatics algorithms",
        "Fluent in Portuguese; leadership & mentoring experience"
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true,
  experience: [
    {
      Stack: "Backend (Python / FastAPI / PostgreSQL)",
      progressPercentage: "85%"
    },
    {Stack: "Cloud & DevOps (AWS / Docker / CI)", progressPercentage: "75%"},
    {Stack: "Frontend (React / TypeScript)", progressPercentage: "70%"}
  ],
  displayCodersrank: false
};

// Work experience section

const workExperiences = {
  display: true,
  experience: [
    {
      role: "Software Engineer",
      company: "Byld Blue",
      companylogo: softwareEngineerIcon,
      date: "Aug 2026 – Dec 2026",
      desc: "Backend and cloud work on an event-driven AWS platform with PostgreSQL.",
      descBullets: [
        "Cut silent message loss in an AWS SQS pipeline from 14 messages a day to zero, with exactly-once device-command delivery across restarts",
        "Made a third-party CRM data sync reliable for 22,000+ customer accounts with set-based SQL, streaming, batching and retry backoff",
        "Replaced a health monitor that never reported a failure with work-based heartbeats, queue-age alarms and Sentry error tracking",
        "Brought 571 never-run tests into required CI and shipped 340 merged pull requests in four months",
        "Built an LLM-as-judge pipeline that grades every production AI reply on a five-measure rubric"
      ]
    },
    {
      role: "Landscape Designer",
      company: "Brigham Young University",
      companylogo: byuMedallionNavy, // TODO: add logo or replace with a generic icon
      date: "Sep 2023 – Aug 2026",
      desc: "",
      descBullets: [
        "Managed complex, multi-step projects requiring precise planning, prioritization, execution, and teamwork",
        "Developed strong problem-solving and organizational skills that translate directly to software development workflows."
      ]
    },
    {
      role: "Area Manager (Leadership & Ops)",
      company: "Greenix Pest Control",
      companylogo: greenixLogo, // TODO: add logo or replace with a generic icon
      date: "May 2023 – Aug 2023",
      desc: "Led outreach, scheduling, and service quality; met sales targets and coordinated multi-team logistics.",
      descBullets: [
        "Managed schedules and delivery of services; revenue milestones achieved",
        "Built communication and leadership skills under pressure"
      ]
    }
    // {
    //   role: "Distribution Associate",
    //   company: "Kool Ice & Distributing",
    //   companylogo: require("./assets/images/ice.png"),
    //   date: "Jun 2020 – Oct 2020",
    //   desc: "Route optimization, inventory display, and store coordination to improve throughput."
    // },
    // {
    //   role: "Volunteer Representative (Portuguese)",
    //   company: "São Paulo, Brazil",
    //   companylogo: require("./assets/images/brazil.png"),
    //   date: "Oct 2020 – Oct 2022",
    //   desc: "Led 15+ volunteers; weekly trainings, progress follow-ups, service projects; taught English classes."
    // }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: true, // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Featured Projects",
  subtitle: "RECENT PERSONAL AND SCHOOL PROJECTS",
  projects: [
    {
      image: sessionRelay,
      projectName: "SessionRelay",
      projectDesc:
        "Turns Claude Code and Codex sessions into short, verified handoffs that any AI agent can search and pick up. A 7-stage pipeline removes secrets before anything leaves the machine. Built with FastAPI, PostgreSQL (pgvector) and Docker, tested with 601 pytest tests plus mutation testing, and deployed on AWS.",
      footerLink: [
        {name: "See Github", url: "https://github.com/kdb82/SessionRelay"}
      ]
    },
    {
      projectName: "Agent Engineering",
      projectDesc:
        "A command-line AI agent I built step by step on the OpenAI Responses API: streaming chat with memory, a tool-call loop with bash and file tools, a decorator that turns typed Python functions into tool schemas, a GitHub MCP connection that asks before writing, and per-session cost tracking. Each step has a report on what I learned about LLM strengths and limits.",
      footerLink: [
        {name: "See Github", url: "https://github.com/kdb82/Agent-engineering"}
      ]
    },
    {
      projectName: "WeekFeed",
      projectDesc:
        "A local-first app that turns git commits and notes into standups and weekly updates. Includes a tool-calling agent whose changes can be undone and a search over your own history that cites its sources. Built with FastAPI, SQLite FTS5, React and TypeScript.",
      footerLink: [
        {name: "See Github", url: "https://github.com/kdb82/WeekFeed"}
      ]
    },
    {
      image: pantryPal,
      projectName: "PantryPal",
      projectDesc:
        "A social recipe and pantry app with an AI chef that runs 13 database tools from natural language. Finalist (top ~2% of 60 submissions). Built with React, 20+ REST endpoints and MongoDB, deployed on AWS.",
      footerLink: [
        {name: "See Github", url: "https://github.com/kdb82/StartupPantryPal"},
        {name: "Live Site", url: "https://startup.pantrypal.click/login"}
      ]
    },
    {
      image: pageBreakerDemo,
      projectName: "Page Breaker",
      projectDesc:
        "A Chrome extension that turns any web page into a destructible pixel-art platformer. A companion agent harness plans, builds, reviews and repairs the extension automatically.",
      footerLink: [
        {name: "See Github", url: "https://github.com/kdb82/page-breaker"},
        {
          name: "Agent Harness",
          url: "https://github.com/kdb82/page-breaker-harness"
        }
      ]
    },
    {
      projectName: "JevClassifier",
      projectDesc:
        "An escalation classifier that decides when a customer text needs a human. Compares a specialized judge model with a general-purpose LLM: about 34x faster and 5x cheaper per call.",
      footerLink: [
        {name: "See Github", url: "https://github.com/kdb82/JevClassifier"}
      ]
    },
    {
      image: chessScreenshot,
      projectName: "Chess Game",
      projectDesc:
        "A multiplayer chess server and command-line client using HTTP and WebSocket, with database persistence and shared modules for chess rules and game state.",
      footerLink: [{name: "See Github", url: "https://github.com/kdb82/chess"}]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      title: "Google Code-In Finalist",
      subtitle:
        "First Pakistani to be selected as Google Code-in Finalist from 4000 students from 77 different countries.",
      image: require("./assets/images/codeInLogo.webp"),
      imageAlt: "Google Code-In Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://drive.google.com/file/d/0B7kazrtMwm5dYkVvNjdNWjNybWJrbndFSHpNY2NFV1p4YmU0/view?usp=sharing"
        },
        {
          name: "Award Letter",
          url: "https://drive.google.com/file/d/0B7kazrtMwm5dekxBTW5hQkg2WXUyR3QzQmR0VERiLXlGRVdF/view?usp=sharing"
        },
        {
          name: "Google Code-in Blog",
          url: "https://opensource.googleblog.com/2019/01/google-code-in-2018-winners.html"
        }
      ]
    },
    {
      title: "Google Assistant Action",
      subtitle:
        "Developed a Google Assistant Action JavaScript Guru that is available on 2 Billion devices world wide.",
      image: require("./assets/images/googleAssistantLogo.webp"),
      imageAlt: "Google Assistant Action Logo",
      footerLink: [
        {
          name: "View Google Assistant Action",
          url: "https://assistant.google.com/services/a/uid/000000100ee688ee?hl=en"
        }
      ]
    },

    {
      title: "PWA Web App Developer",
      subtitle: "Completed Certifcation from SMIT for PWA Web App Development",
      image: require("./assets/images/pwaLogo.webp"),
      imageAlt: "PWA Logo",
      footerLink: [
        {name: "Certification", url: ""},
        {
          name: "Final Project",
          url: "https://pakistan-olx-1.firebaseapp.com/"
        }
      ]
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "false", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  display: true // Set false to hide this section, defaults to true
};

// Update this section even if you have github linked, in case the linking fails
const contactInfo = {
  title: emoji("Contact Me ☏"),
  subtitle:
    "Open to internships and new-grad roles. I reply faster than my CI pipeline.",
  number: "+1(208)970-4724",
  email_address: "kdnbradshaw@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  bigProjects,
  openSource,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
