// Case-study content — extracted from Figma project pages
// (CSIx 2020:40, Giftees 2059:1819, Harvest Direct 2059:1905).

type TagVariant = "education" | "freelance" | "part-time" | "full-time";

export interface CaseImage {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
  bg?: string;
}
export interface CaseCard {
  title: string;
  image: CaseImage;
  text: string[];
}
export interface CaseStudy {
  slug: string;
  title: string;
  tags: { label: string; variant: TagVariant }[];
  heroBg: string;
  heroImage: string;
  heroFit: "cover" | "contain";
  lead: string;
  meta: { client: string; role: string; timeline: string };
  problem: string[];
  approach: string[];
  progressCaption: string;
  progress: CaseCard[];
  outcomeCaption: string;
  outcome: CaseCard[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "csix",
    title: "CSIx Dashboard",
    tags: [
      { label: "Part-Time", variant: "part-time" },
      { label: "Freelance", variant: "freelance" },
    ],
    heroBg: "#0c202e",
    heroImage: "/projects/csix/hero.png",
    heroFit: "contain",
    lead: "Cooperated on the planning, design, and final creation of a data-driven dashboard intended to both record and display large quantities of valuable information and metrics for companies managing CSI portfolios.",
    meta: { client: "QuickLaunch", role: "UI/UX Designer", timeline: "8 Weeks" },
    problem: [
      "Effective corporate social investment is rarely limited by funding — it's limited by data. Most organisations managing CSI portfolios are forced to rely on inconsistent metrics, manual monitoring and evaluation processes, and fragmented systems. The result is impact that is anecdotal, leaving opportunities to improve, scale, or redirect investment permanently out of reach.",
    ],
    approach: [
      "Tackling this problem required immense foundational understanding. This meant that the first step would be in-depth and detailed research regarding CSI portfolios and competing data-platforms. We also maintained direct contact with companies that met the criteria for the ideal consumer, so that we could receive live feedback in response to our progress. Before low-fidelity outputs could be attempted, we first needed to map out the user-journey in the form of a User Flow. This helped us visualize a bigger picture of what exactly we needed to create.",
      "From there, we could separate each step in the flow as a section or frame to design for. It was imperative that the dashboard be as intuitive and easy to digest and navigate as possible, while still including many features that would give it the advantage over competing applications. Low fidelity sketches helped create a picture of how we would achieve this. The feedback at this stage was the most crucial, as messing up the foundation would create many complications later down the line. We presented progress in meetings multiple times every week to ensure that no stone was left un-turned, as well as provided the contractors with live access to our working files where they could leave comments and suggestions.",
      "Once the foundation (Research & Understanding, User Flows, and Low Fidelity Sketches) was complete, we moved on to the Medium Fidelity section. This is where we began Wireframing and creating basic components. The Wireframes displayed as basic and naked placeholders that left room for changes and adjustments based on feedback. This phase proved to be the most time-consuming — with the most feedback received and applied. Although the Medium Fidelity output was frustrating and time consuming, it created an easy pathway for the High Fidelity, or final, output.",
      "High Fidelity output creation comprised of taking the finalised components and company branding, and applying this to the Medium Fidelity Wireframes. During this process, we did a lot of cross-checking and revisiting to ensure that everything was as the client requested.",
    ],
    progressCaption: "Visuals provided for various ‘landmarks’ throughout the duration of the project.",
    progress: [
      {
        title: "User Flows",
        image: { src: "/projects/csix/userflows.png", alt: "User flow diagram", fit: "cover" },
        text: [
          "Mapping out the user journey in a flowchart allowed us to visualise what we were designing, as well as notice any gaps before the foundation is set.",
          "We used a standard ‘User Flow’ layout, creating and combining various different flows like pieces of a puzzle until we had the full picture.",
        ],
      },
      {
        title: "Low Fidelity Sketches",
        image: { src: "/projects/csix/lowfi.png", alt: "Low fidelity sketches", fit: "cover" },
        text: [
          "Each flow was turned into a series of very rough digital sketches. While lacking detail, they helped us understand what needed to be done.",
          "These sketches were to start confirming the layout, as well as the overall look and feel for the user.",
        ],
      },
      {
        title: "Medium Fidelity Wireframes",
        image: { src: "/projects/csix/medfi.png", alt: "Medium fidelity wireframes", fit: "cover" },
        text: [
          "Wireframing proved to be the most time-consuming and difficult portion of the project. This is where the process and functionality were finalised.",
          "Creating detailed and complete Wireframes require all bugs and changes to be ironed out before they can be completed.",
        ],
      },
      {
        title: "High Fidelity Output",
        image: { src: "/projects/csix/highfi.png", alt: "High fidelity mockup", fit: "cover" },
        text: [
          "High Fidelity is all about the look, feel, and final details. The app itself was now completed, and it now required the company branding and style to be applied.",
          "This phase is fairly fast, using mostly pre-made components and assets.",
        ],
      },
    ],
    outcomeCaption:
      "The final product was a fully intuitive and data-driven dashboard, solving the problem of unmeasured impact repelling investors from interest in CSI portfolios, while still being simple to use and pleasing to the eye.",
    outcome: [
      {
        title: "High Fidelity Output — Project Overview (Map View)",
        image: { src: "/projects/csix/map.png", alt: "Project overview map view", fit: "cover" },
        text: [
          "A look at the final Project View, in ‘Map Display’ with pins to represent the location of each project.",
          "Clicking on a pin brings up detailed project information, as well as a media gallery containing visual evidence of impact.",
        ],
      },
      {
        title: "High Fidelity Output — Insights Page",
        image: { src: "/projects/csix/insights.png", alt: "Insights page", fit: "cover" },
        text: [
          "A look at the final Insights page, displaying the finance based metrics so that impact becomes tangible.",
          "Information can be shared through a link to the page, or a report can be generated and downloaded for a more professional output.",
        ],
      },
    ],
  },

  {
    slug: "giftees",
    title: "Giftees Website Redesign",
    tags: [
      { label: "Part-Time", variant: "part-time" },
      { label: "Freelance", variant: "freelance" },
    ],
    heroBg: "#fd5353",
    heroImage: "/projects/giftees/hero.png",
    heroFit: "contain",
    lead: "Cooperated on the complete re-vitalisation and re-design of a platform that used online communication to assist in physical gift-giving — created by the aspiring company Giftees, based in Amsterdam.",
    meta: { client: "Giftees", role: "UI/UX Designer", timeline: "4 Weeks" },
    problem: [
      "An existing digital presence that is not representing the brand as expected. While the core identity is in place, the site lacks visual consistency and fails to communicate the warmth and approachability central to the brand. There is no desire for a re-brand, but rather a complete overhaul of everything the user sees and interacts with.",
      "(A new illustration system, a rebuilt component library, end-to-end user testing, and the design of several new pages to better serve the site's goals.)",
    ],
    approach: [
      "The company, Giftees, celebrates expressions of love and gratitude through gift-giving. They created a platform that allows users to purchase gifts for long-distance companions from their own local goods & services — celebrating relationship, as well as local economies. As designers, this project was closely aligned with our own values, making the processes substantially less challenging.",
      "The first step we took towards improving their website was understanding their brand and business goals. We wanted to formulate a deep understanding of their values and core identity. Meeting with the owner allowed us to establish a mutual understanding of not only his brand, but also the full scope of expectations — as well as the ideal version of his desired outcome.",
      "We decided to create a presentation in which we cross-referenced our understanding of his brand with the website that was currently in use. Including both annotations of features that we felt were effective, as well as detailed criticism, helped the client understand where the original design was successful and also where it fell-short. The changes we suggested to alter the look and feel were consistency based — spacing, icons, colour, repetitive layout, and font/element sizing. The presentation also included rough Wireframes of potential layouts and minor changes that could be made.",
      "We went ahead and created a few high-fidelity variations of the Landing Page Hero. By allowing the client to select his preference, we would have a more exact understanding of the desired look & feel for the new website. We presented 3 variations of the Hero, and the client selected aspects from each one. Combining these together was a fairly simple process — leaving us with the perfect foundation for the remainder of the design. Before continuing, we began redesigning all of the existing icons and components used in the website, as well as creating new ones where we felt more visuals might be required.",
    ],
    progressCaption: "Visuals provided for various ‘landmarks’ throughout the duration of the project.",
    progress: [
      {
        title: "Presentation for Client",
        image: { src: "/projects/giftees/presentation.png", alt: "Client presentation", fit: "contain", bg: "#ffffff" },
        text: [
          "We presented the client with a breakdown and analysis of their existing website.",
          "It included positive comments as well as more constructive critique to illustrate where our services would be most valuable.",
        ],
      },
      {
        title: "Rough — Unofficial Wireframes",
        image: { src: "/projects/giftees/wireframes.png", alt: "Rough wireframes", fit: "contain", bg: "#fdfdfd" },
        text: [
          "We picked sections of the website we felt could use a complete re-design and created very rough and unofficial wireframes.",
          "These layout examples were to assist the client in visualizing the potential changes, as well as nurture suspense and excitement.",
        ],
      },
      {
        title: "Hero Variation Options",
        image: { src: "/projects/giftees/herovars.png", alt: "Hero variation options", fit: "contain", bg: "#efb3cc" },
        text: [
          "We then created a few High-Fidelity versions of the Hero which included aspects the client wanted. (Flags to represent location, a phone showing a staged SMS convo, etc.)",
          "The client was aware that these were not final and would still be altered.",
        ],
      },
      {
        title: "Icons & Component System Redesign",
        image: { src: "/projects/giftees/icons.png", alt: "Icon and component system", fit: "contain" },
        text: [
          "We compiled a list of the website's existing icons, as well as icons we wanted to include. These would be redesigned to be consistent to the brand, as well as each other.",
          "This process was lengthy, but really polished the final look & feel.",
        ],
      },
    ],
    outcomeCaption:
      "The final product was a cohesive and friendly website that represented the brand and its values in a more appropriate and accurate way. The new colour palette, layout, icons, and components helped fulfill the client's ideal design.",
    outcome: [
      {
        title: "Redesigned Hero Section",
        image: { src: "/projects/giftees/outhero.png", alt: "Redesigned hero section", fit: "contain", bg: "#ffffff" },
        text: [
          "As well as part of the new instructions with the custom icons and colours. The SMS conversation was moved below to reduce clutter.",
          "The cart in the top right becomes filled with small gift icons when you are ready to check out.",
        ],
      },
      {
        title: "About Section & Shopping Section",
        image: { src: "/projects/giftees/about.png", alt: "About and shopping sections", fit: "contain", bg: "#efb4cb" },
        text: [
          "We combined various icons and allowed some variation in the colour palette to create the graphics for the About section.",
          "The Shopping section was more complicated, using a real map and pins that allows users to visualise where they are buying from or gifting to.",
        ],
      },
    ],
  },

  {
    slug: "harvest",
    title: "Harvest Direct",
    tags: [
      { label: "Full-Time", variant: "full-time" },
      { label: "Education", variant: "education" },
    ],
    heroBg: "#fff7f1",
    heroImage: "/projects/harvest/hero.png",
    heroFit: "contain",
    lead: "Created, from scratch, a complete brand identity, an ideal consumer base, and a mobile shopping application — with a rewards feature, for a company called Harvest Direct, created by the college curriculum.",
    meta: { client: "Greenside Design", role: "Student", timeline: "8 Weeks" },
    problem: [
      "Despite the growing demand for seasonal, organic produce — most existing solutions make the discovery and purchasing experience feel transactional and uninspiring; failing to connect users to the story behind their food. Harvest Direct requires a mobile app that makes buying locally-farmed organic produce feel as warm and inviting as the cooking experiences they unlock — incentivising the consumer as well as aiding the local farms.",
    ],
    approach: [
      "Harvest Direct was a university project given to us in our final year of study. This meant that the brief and expectations were vast, as well as very closely monitored. The project required us to start from the very beginning. Harvest Direct was simply a name given to us with nothing else tied to it. The brand needed to successfully celebrate and represent local farms and local-grown produce, as well as incentivise the consumer to use it. We needed to create the consumer, the problem, and then frame the brand and app as the solution. This meant that our first step after general research was to create User Personas, as well as the problems these personas would be facing.",
      "Once that was completed, I started with the app functionality and basics of the branding simultaneously. I created a fairly fast logo, without following my normal design process due to time constraints, and picked simple fonts like Montserrat and Poppins to represent the brand. I then had to create a brand guideline including values, a brand mission, and a motto, and then moved on to colours and assets. I settled on a deep natural green, with complimentary orange and beige accents. On the side, I worked to develop the User Flows, as well as simple prototypes for basic app functionality. This was done to receive the green light from my lecturers on the look & feel, and chosen method of incentive, before moving on with my concept. We had very little time to spare on the aesthetics as the UI/UX would require most of our allocated effort.",
      "Once the concept and final ideas were approved, I went ahead with Mid-Fidelity wireframes for all pages and aspects of the app. This part was very time-consuming, but was the most crucial in ensuring the design would be complete and not fall short in any aspects. Creating the final screens was a fairly easy process once all the components and a style sheet were created.",
      "The final deliverables included a detailed documentation of our entire process and all of our research, a brand guideline, a style sheet, a working Figma prototype, mockups, our incentive explained, as well as a Behance presentation of the final outcome.",
    ],
    progressCaption: "Visuals provided for various ‘landmarks’ throughout the duration of the project.",
    progress: [
      {
        title: "User Personas",
        image: { src: "/projects/harvest/personas.png", alt: "User personas", fit: "cover" },
        text: [
          "Combining my research with some information provided by our lecturers we developed personas that would benefit from our app.",
          "These personas helped us design as a tool for problem-solving, and also ensured we would create something meaningful.",
        ],
      },
      {
        title: "Starting Basic Functionality",
        image: { src: "/projects/harvest/functionality.png", alt: "Basic functionality prototype", fit: "contain", bg: "#fff7f1" },
        text: [
          "While working on the User Flows and establishing the basics of the app's functions and features, I created a prototype of the home page.",
          "This was done to receive a green-light for my concept so I could solidify a foundation before moving forward.",
        ],
      },
      {
        title: "Basic Branding",
        image: { src: "/projects/harvest/branding.png", alt: "Basic branding", fit: "contain", bg: "#fff7f1" },
        text: [
          "The branding had to be completed with haste as it was only a secondary to the main deliverable.",
          "The style sheet I used to work from in my Figma document hosted the basic colours, logo, fonts, and most used components.",
        ],
      },
      {
        title: "The Final Screens",
        image: { src: "/projects/harvest/finalscreens.png", alt: "Final app screens", fit: "cover" },
        text: [
          "The app focused on produce boxes with associated recipes. The boxes would contain the ingredients to make healthy meals.",
          "While the ‘shopping’ aspect was completed for you to avoid overwhelm, we wanted the user to still be in control.",
        ],
      },
    ],
    outcomeCaption:
      "The app I delivered at the end of the 8 week project duration was a reward-based system that used positive reinforcement through earning points in order to encourage healthy and organic eating. The look & feel was healthy, clean, and very easy to use. The brand and app celebrated and encouraged the purchase of locally-grown organic produce.",
    outcome: [
      {
        title: "Recipes & Produce",
        image: { src: "/projects/harvest/recipes.png", alt: "Recipes and produce screens", fit: "cover" },
        text: [
          "The Recipe pages includes a downloadable PDF, as well as a consumer voted star rating, and a link to recipe boxes with these ingredients.",
          "From there, users are able to browse other boxes or similar recipes and add adjustable quantities easily to their cart.",
        ],
      },
      {
        title: "Rewards System",
        image: { src: "/projects/harvest/rewards.png", alt: "Rewards system screens", fit: "cover" },
        text: [
          "My chosen incentive to keep organic produce and healthy eating relevant was a rewards system through points.",
          "Purchasing and logging in daily would allocate points to the consumer that affected their score on the leaderboard.",
        ],
      },
    ],
  },
];

export const caseStudyMap = Object.fromEntries(caseStudies.map((c) => [c.slug, c]));
