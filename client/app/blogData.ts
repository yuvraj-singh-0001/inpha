export type TestimonialCategory = "Schools" | "Parents" | "Business Clients";

export interface TestimonialSlot {
  id: string;
  category: TestimonialCategory;
  quoteLabel: string;
  authorLabel: string;
  context: string;
}

export const testimonialSlots: TestimonialSlot[] = [
  {
    id: "school-principal",
    category: "Schools",
    quoteLabel:
      "Structured school policies, practical teacher workshops, and well-organized campus spaces that faculty can apply from day one—backed by responsive follow-up after rollout.",
    authorLabel: "School Leadership & Academic Coordinators",
    context: "School Policy Development · Teacher Training · Campus Setup",
  },
  {
    id: "parent-feedback",
    category: "Parents",
    quoteLabel:
      "Engaging, screen-free camps and student skill labs where children speak up confidently, collaborate in small groups, and stay excited for every session.",
    authorLabel: "Parents & Student Camp Participants",
    context: "Summer & Winter Camps · Speaking, Writing & Thinking Labs",
  },
  {
    id: "business-client",
    category: "Business Clients",
    quoteLabel:
      "One connected team for our website, app, visual identity, and social media campaigns—clear timelines, thoughtful execution, and zero multi-vendor headaches.",
    authorLabel: "Founders, Educators & Brand Teams",
    context: "App & Web Development · Creative Studio · Social Media",
  },
];

export type BlogCategory = "Parenting" | "Education" | "Branding" | "Tech";

export interface BlogSectionPoint {
  title: string;
  detail: string;
}

export interface BlogArticle {
  slug: string;
  category: BlogCategory;
  title: string;
  excerpt: string;
  readTime: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  relatedServiceHref: string;
  relatedServiceLabel: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
    points: BlogSectionPoint[];
  }>;
  takeaways: string[];
}

export const blogArticles: BlogArticle[] = [
  // Education (2 articles)
  {
    slug: "how-schools-build-clear-policies-and-supportive-classrooms",
    category: "Education",
    title: "How schools turn policy documents into everyday classroom habits",
    excerpt:
      "Simple ways school leaders connect written rules, teacher training, and neat classrooms so staff and parents stay on the same page.",
    readTime: "5 min read",
    image: "/images/school-campus-planning.jpg",
    imageAlt:
      "Indian school principal and senior educators reviewing academic policy handbooks together",
    imageCaption: "School Policy & Planning",
    relatedServiceHref: "/school#school-policy-development",
    relatedServiceLabel: "School Policy Development",
    sections: [
      {
        heading: "Why many school handbooks go unread",
        paragraphs: [
          "Most schools keep rulebooks and circulars in office folders, yet teachers still face confusing moments during a busy school day. When rules are written in heavy, formal English or split across old notices, staff end up guessing instead of following one shared standard.",
        ],
        points: [
          {
            title: "Use simple, everyday wording",
            detail:
              "Write academic, discipline, and parent rules in clear short sentences so any new teacher can understand them in five minutes.",
          },
          {
            title: "Put all rules in one master guide",
            detail:
              "Keep attendance, homework, safety, and classroom expectations inside one updated handbook instead of scattered WhatsApp notices.",
          },
          {
            title: "Explain the reason behind each rule",
            detail:
              "When teachers and parents know how a rule protects child safety and fairness, everyone follows it willingly.",
          },
        ],
      },
      {
        heading: "Helping teachers practice policies in real classes",
        paragraphs: [
          "A written rule only works when teachers know how to use it in real class situations. Short, hands-on workshops help staff turn written guidelines into calm daily routines before the term begins.",
        ],
        points: [
          {
            title: "Practice real classroom situations",
            detail:
              "Walk teachers through common examples—like late arrivals, peer conflict, or parent calls—so responses stay fair across every section.",
          },
          {
            title: "Align new and senior faculty together",
            detail:
              "Shared orientation ensures students get consistent guidance whether they are in Grade 2 or Grade 9.",
          },
          {
            title: "Give parents a short summary sheet",
            detail:
              "Share a friendly 1-page parent guide at orientation so families know school timings, safety rules, and how to reach teachers.",
          },
        ],
      },
      {
        heading: "Making the campus match your school values",
        paragraphs: [
          "Neat reading corners, clear wall signs, welcoming front desks, and organized classrooms quietly support the exact habits written in your school handbook.",
        ],
        points: [
          {
            title: "Set up clear learning zones",
            detail:
              "Arrange seating, board visibility, and book corners so classrooms invite focus without teachers constantly raising their voices.",
          },
          {
            title: "Keep safety and direction signs visible",
            detail:
              "Simple visual signs near stairs, corridors, and play areas help younger students move safely every day.",
          },
          {
            title: "Review spaces before every new term",
            detail:
              "A quick campus walk-through with coordinators fixes clutter and wear early, keeping parents confident when they visit.",
          },
        ],
      },
    ],
    takeaways: [
      "Write school, child-care, and parent rules in clear everyday English.",
      "Pair new policies with short, scenario-based teacher training sessions.",
      "Make classroom layout and campus signs match your school's daily values.",
    ],
  },
  {
    slug: "practical-teacher-training-and-campus-safety-workshops",
    category: "Education",
    title: "Why practical teacher training and safety drills build parent trust",
    excerpt:
      "How interactive teacher sessions, digital safety classes, and hands-on emergency drills make every school day safer and stronger.",
    readTime: "5 min read",
    image: "/images/teacher-training-session.jpg",
    imageAlt:
      "Educators participating in an interactive school teacher training workshop",
    imageCaption: "Teacher Training & Safety",
    relatedServiceHref: "/school#teacher-training",
    relatedServiceLabel: "Teacher Training",
    sections: [
      {
        heading: "Why teachers prefer hands-on workshops over long lectures",
        paragraphs: [
          "Teachers already manage full timetables, notebooks, and parent updates, so long slide lectures rarely change daily teaching. Practical teacher training gives educators ready-to-use class methods they can try the very next morning.",
        ],
        points: [
          {
            title: "Focus on active classroom engagement",
            detail:
              "Train teachers in quick attention starters, group tasks, and visual explanations that keep mixed-speed learners involved.",
          },
          {
            title: "Support calm communication habits",
            detail:
              "Practice encouraging feedback phrasing that builds student confidence while maintaining classroom discipline.",
          },
          {
            title: "Provide simple take-away templates",
            detail:
              "Give faculty ready lesson checklists and activity prompts instead of abstract theory notes.",
          },
        ],
      },
      {
        heading: "Preparing staff and students for real-life safety",
        paragraphs: [
          "Parents judge a school just as much by safety readiness as by exam marks. Combining teacher development with live first-aid, fire safety, and online safety workshops protects the entire campus community.",
        ],
        points: [
          {
            title: "First-aid & CPR awareness",
            detail:
              "Show teachers and senior students step-by-step responses for minor injuries, fainting, and medical emergencies before help arrives.",
          },
          {
            title: "Hands-on fire safety drills",
            detail:
              "Practice calm evacuation routes and safe extinguisher demonstrations so nobody panics during an alert.",
          },
          {
            title: "Student digital footprint sessions",
            detail:
              "Teach older students safe password habits, respectful online behaviour, and how to handle cyberbullying early.",
          },
        ],
      },
      {
        heading: "Checking in after the workshop keeps habits alive",
        paragraphs: [
          "One-day talks are easy to forget once exams approach. Simple post-workshop check-ins keep practical classroom and safety routines strong across the entire school year.",
        ],
        points: [
          {
            title: "Schedule 30-day follow-up reviews",
            detail:
              "Review what worked smoothly in classrooms and refine any step where teachers need extra support.",
          },
          {
            title: "Involve academic coordinators early",
            detail:
              "When coordinators attend workshops alongside faculty, daily mentoring stays consistent inside the school.",
          },
          {
            title: "Update parents on safety initiatives",
            detail:
              "Sharing brief safety-drill and training highlights builds lasting pride and trust among parents.",
          },
        ],
      },
    ],
    takeaways: [
      "Keep teacher workshops activity-based and built around real classroom challenges.",
      "Include first-aid, fire safety, and online safety sessions during the school term.",
      "Support teachers with post-workshop follow-up rather than one-off talks.",
    ],
  },

  // Parenting (2 articles)
  {
    slug: "choosing-screen-free-holiday-camps-for-curious-children",
    category: "Parenting",
    title: "What to look for in a summer or winter camp for your child",
    excerpt:
      "An easy guide for parents and schools choosing holiday camps that grow teamwork, real-world skills, and screen-free curiosity.",
    readTime: "4 min read",
    image: "/images/camp-summer-cricket.jpg",
    imageAlt:
      "School students playing outdoor cricket and team activities during an INPHA camp",
    imageCaption: "Summer & Winter Camps",
    relatedServiceHref: "/student#summer-camp",
    relatedServiceLabel: "Summer & Winter Camps",
    sections: [
      {
        heading: "Turning school breaks into active, screen-free learning",
        paragraphs: [
          "School holidays give children much-needed rest away from exam tension. Without a healthy routine, however, long breaks quickly turn into endless hours of mobile phones and television.",
        ],
        points: [
          {
            title: "Prioritize hands-on making and movement",
            detail:
              "Look for camps where children run outdoors, build team projects, and solve real puzzles instead of sitting with screens.",
          },
          {
            title: "Encourage natural curiosity without grades",
            detail:
              "Free from test marks, shy children ask more questions and discover hobbies they never knew they loved.",
          },
          {
            title: "Build real friendships across activities",
            detail:
              "Partner games and group challenges help kids learn sharing, patience, and healthy sportsmanship.",
          },
        ],
      },
      {
        heading: "Why age groups matter in every camp",
        paragraphs: [
          "A younger primary child and a middle-school student enjoy very different challenges. Good student camps plan tasks carefully around each age band.",
        ],
        points: [
          {
            title: "Separate primary and senior groups",
            detail:
              "Tailored difficulty keeps younger kids feeling safe and stops older students from getting bored.",
          },
          {
            title: "Mix sports, strategy, and creativity",
            detail:
              "Alternating cricket or basketball with indoor chess, storytelling, and craft labs keeps energy balanced all day.",
          },
          {
            title: "Ensure attentive adult supervision",
            detail:
              "Small batch sizes allow coaches and mentors to notice every single child.",
          },
        ],
      },
      {
        heading: "Final-day showcases build real confidence",
        paragraphs: [
          "How a camp finishes matters just as much as how it starts. Ending with a live student showcase turns camp memories into lasting self-belief.",
        ],
        points: [
          {
            title: "Let every child present something",
            detail:
              "Speaking a few lines on stage, displaying a model, or sharing team results boosts pride and posture.",
          },
          {
            title: "Share reflection notes with parents",
            detail:
              "Parents love seeing clear highlights of what strengths their child showed during the break.",
          },
          {
            title: "Carry confidence back to school",
            detail:
              "Students who enjoy holiday workshops participate more actively when regular classes reopen.",
          },
        ],
      },
    ],
    takeaways: [
      "Pick camps focused on outdoor play, hands-on projects, and team games.",
      "Ensure activities are planned separately for younger and older age groups.",
      "Look for an end-of-camp showcase so children can proudly share what they learned.",
    ],
  },
  {
    slug: "building-student-confidence-through-speaking-writing-and-debate",
    category: "Parenting",
    title: "How speaking, writing, and debating unlock quiet student potential",
    excerpt:
      "Why small-group skill labs in public speaking, creative writing, thinking, and debate help shy children express their ideas clearly.",
    readTime: "5 min read",
    image: "/images/skill-debate-speaking.jpg",
    imageAlt:
      "Student speaking confidently from a podium during a school debate and speaking session",
    imageCaption: "Speaking & Student Skill Labs",
    relatedServiceHref: "/student#public-speaking",
    relatedServiceLabel: "Student Skill Labs",
    sections: [
      {
        heading: "Speaking confidently is a skill anyone can learn",
        paragraphs: [
          "Many bright students stay quiet in class not because they lack ideas, but because they feel nervous speaking in front of peers. Supportive small-group sessions remove stage fear step by step.",
        ],
        points: [
          {
            title: "Start with short, friendly speaking rounds",
            detail:
              "Students begin with 60-second talks on familiar topics in warm peer groups rather than intimidating auditoriums.",
          },
          {
            title: "Practice posture, eye contact, and voice",
            detail:
              "Simple body-language habits help children feel calmer even before their first sentence starts.",
          },
          {
            title: "Learn respectful listening and rebuttal",
            detail:
              "Debating teaches students to listen closely, organize reasons clearly, and disagree politely.",
          },
        ],
      },
      {
        heading: "Connecting writing, critical thinking, and design thinking",
        paragraphs: [
          "Clear speaking begins with clear thinking. Pairing communication labs with creative writing and problem-solving workshops builds rounded, confident learners.",
        ],
        points: [
          {
            title: "Creative writing builds imagination",
            detail:
              "Story prompts and structured expression exercises help students turn scattered thoughts into readable essays and stories.",
          },
          {
            title: "Critical thinking sharpens reasoning",
            detail:
              "Students practice spotting gaps, comparing viewpoints, and backing opinions with clear facts.",
          },
          {
            title: "Design thinking & design intelligence",
            detail:
              "Hands-on challenges let learners sketch real solutions to everyday school or community problems.",
          },
        ],
      },
      {
        heading: "Kind mentors turn mistakes into growth",
        paragraphs: [
          "Unlike high-stress exams, well-run skill labs reward effort and curiosity so every child looks forward to trying new things.",
        ],
        points: [
          {
            title: "Give balanced, encouraging feedback",
            detail:
              "Mentors highlight one strength first and one small fix next so students stay eager to improve.",
          },
          {
            title: "Available on-campus and online",
            detail:
              "Schools can run full skill-lab batches on campus, while parents can enroll children in focused online or seasonal programs.",
          },
          {
            title: "Build habits useful beyond marks",
            detail:
              "Strong communication helps students across school interviews, leadership roles, and daily life.",
          },
        ],
      },
    ],
    takeaways: [
      "Small, friendly practice groups help hesitant speakers build stage comfort.",
      "Combine writing and speaking with critical and design thinking exercises.",
      "Consistent skill workshops build confidence that lasts far beyond exam marks.",
    ],
  },

  // Branding (2 articles)
  {
    slug: "building-a-consistent-brand-website-and-social-system",
    category: "Branding",
    title: "Why logos, websites, and social templates work better together",
    excerpt:
      "How schools and growing businesses avoid a messy mixed look by keeping their logo, website, and daily social posts in one clear style.",
    readTime: "4 min read",
    image: "/images/tech-creative-studio.jpg",
    imageAlt:
      "Creative design studio displaying cohesive mobile UI, brand identity, and graphic layout tools",
    imageCaption: "Brand Identity & Visual Systems",
    relatedServiceHref: "/creative#logo-design",
    relatedServiceLabel: "Logo & Graphic Design",
    sections: [
      {
        heading: "The problem with hiring separate teams for every task",
        paragraphs: [
          "Many schools and businesses hire one freelancer for a logo, someone else for a website, and a third person for social posts. Soon every channel uses different colours, mismatched fonts, and mixed messages that weaken trust.",
        ],
        points: [
          {
            title: "Avoid clashing colours and fonts",
            detail:
              "Using one unified visual guide keeps your website, campus banners, and Instagram posts looking unmistakably yours.",
          },
          {
            title: "Save hours of repeated briefing",
            detail:
              "One creative team already understands your voice, saving leaders from explaining basic goals over and over.",
          },
          {
            title: "Build instant recognition on first glance",
            detail:
              "When families or buyers see a clean, steady look everywhere, trust grows naturally before you even speak.",
          },
        ],
      },
      {
        heading: "Ready-to-use templates make daily posting easy",
        paragraphs: [
          "Your office team should not need a designer every morning just to share a holiday notice, event invite, or achievement post.",
        ],
        points: [
          {
            title: "Reusable social post layouts",
            detail:
              "Branded announcement, testimonial, and admissions templates let your staff plug in text and photos in minutes.",
          },
          {
            title: "Consistent image framing and typography",
            detail:
              "Even fast urgent updates still look sharp, balanced, and easy to read on small phone screens.",
          },
          {
            title: "Works across Instagram, Facebook & LinkedIn",
            detail:
              "Prepared formats adapt cleanly across posts, stories, and YouTube thumbnails.",
          },
        ],
      },
      {
        heading: "Good design leads smoothly to client enquiries",
        paragraphs: [
          "Strong branding is not just decoration—it helps visitors feel confident enough to call your desk or submit your contact form.",
        ],
        points: [
          {
            title: "Match social promises to website pages",
            detail:
              "When someone clicks an admissions or product link, they land on a matching page with clear answers right away.",
          },
          {
            title: "Keep print and digital aligned",
            detail:
              "Brochures, ID cards, websites, and reels reinforce the exact same quality standard.",
          },
          {
            title: "Track what drives enquiries",
            detail:
              "Structured campaigns show clearly which topics and creatives bring real calls and form leads.",
          },
        ],
      },
    ],
    takeaways: [
      "Keep your logo, colours, and fonts consistent across print, web, and social media.",
      "Use ready-made brand templates so your team can post daily updates faster.",
      "Connect social campaigns smoothly to matching website enquiry pages.",
    ],
  },
  {
    slug: "admissions-videos-brochures-and-social-reels-for-schools",
    category: "Branding",
    title: "How school reels, brochures, and campus visuals win parent trust",
    excerpt:
      "Easy ways schools and organizations use clean video edits, printed brochures, and social campaigns to turn views into admissions.",
    readTime: "4 min read",
    image: "/images/campus-classroom-setup.jpg",
    imageAlt:
      "Bright organized modern classroom space ready for campus tours and school branding",
    imageCaption: "Admissions Videos & Print Brochures",
    relatedServiceHref: "/creative#video-editing",
    relatedServiceLabel: "Creative Studio",
    sections: [
      {
        heading: "Parents check your videos and photos before visiting",
        paragraphs: [
          "Before booking a campus tour or filling out an enquiry form, parents scroll through your Instagram reels, YouTube clips, and Google photos. Authentic videos let families experience your classrooms and warmth right from home.",
        ],
        points: [
          {
            title: "Show real classrooms and student energy",
            detail:
              "Short walkthrough clips, sports highlights, and teacher welcomes feel far more trustworthy than stock photos.",
          },
          {
            title: "Keep mobile videos crisp with captions",
            detail:
              "Clean editing, clear sound, and short on-screen captions ensure viewers understand your story even on mute.",
          },
          {
            title: "Highlight workshops and holiday camps",
            detail:
              "Clips of active debates, labs, and outdoor games prove your focus on overall child growth.",
          },
        ],
      },
      {
        heading: "Printed brochures still matter at the front desk",
        paragraphs: [
          "When parents visit your school office or event stall, clean brochures, flyers, and campus banners anchor trust offline.",
        ],
        points: [
          {
            title: "Organize details cleanly for busy parents",
            detail:
              "Highlight grade structure, campus safety, key programs, and admissions steps with plenty of breathing room.",
          },
          {
            title: "Use high-resolution real campus photography",
            detail:
              "Real tidy classrooms and smiling group activities make printed materials stand out immediately.",
          },
          {
            title: "Include clear QR codes and phone lines",
            detail:
              "Make it effortless for families taking a brochure home to jump straight to your website or enquiry desk.",
          },
        ],
      },
      {
        heading: "Planned seasonal campaigns bring steady leads",
        paragraphs: [
          "Posting only once in a while rarely brings steady enquiries. Pairing real videos with a simple admissions or launch calendar keeps interest strong.",
        ],
        points: [
          {
            title: "Plan admissions and camp months ahead",
            detail:
              "Map out weekly topics covering academics, safety, camps, and parent FAQs before peak enquiry season starts.",
          },
          {
            title: "Pair every post with one clear action",
            detail:
              "Guide readers directly to a Free Consultation button, campus visit booking, or WhatsApp contact.",
          },
          {
            title: "Measure enquiries every two weeks",
            detail:
              "Repeat the themes parents ask about most and refine creatives based on real responses.",
          },
        ],
      },
    ],
    takeaways: [
      "Share real classrooms, student events, and teacher clips in short mobile reels.",
      "Match printed brochures and banners with your website and social look.",
      "Always include one clear link or phone CTA in seasonal campaigns.",
    ],
  },

  // Tech (2 articles)
  {
    slug: "planning-a-practical-website-or-app-for-your-organization",
    category: "Tech",
    title: "Planning a clean website or app that brings real client enquiries",
    excerpt:
      "How clear page layouts, fast phone loading, and simple contact forms turn everyday website visitors into real calls and leads.",
    readTime: "4 min read",
    image: "/images/workshop-digital-safety.jpg",
    imageAlt:
      "Structured technology session demonstrating clear digital communication and screen clarity",
    imageCaption: "Websites & App Planning",
    relatedServiceHref: "/appweb#web-development",
    relatedServiceLabel: "App & Web Development",
    sections: [
      {
        heading: "Explain what you do in the first five seconds",
        paragraphs: [
          "Whether a parent opens a school portal or a founder checks an app agency, visitors decide in five seconds whether they have found the right team. Clear headlines and simple descriptions beat flashy effects every time.",
        ],
        points: [
          {
            title: "Lead with plain benefits",
            detail:
              "State who you help, what services you provide, and how to contact you right above the first fold.",
          },
          {
            title: "Keep navigation short and obvious",
            detail:
              "Clear links for Services, School Care, Tech Solutions, and Contact let visitors reach answers in one click.",
          },
          {
            title: "Use real photos over generic stock art",
            detail:
              "Authentic campus, workshop, and studio photos build immediate credibility.",
          },
        ],
      },
      {
        heading: "Give every service its own clear space",
        paragraphs: [
          "Hiding ten offerings inside one vague paragraph confuses both users and Google. Dedicated, well-structured sections answer questions faster and rank better.",
        ],
        points: [
          {
            title: "Create dedicated service hubs",
            detail:
              "Give each core offering clear deliverables, real process steps, and common FAQs.",
          },
          {
            title: "Write honest titles and descriptions",
            detail:
              "Clear page titles matching what clients actually type in Google bring qualified traffic.",
          },
          {
            title: "Link related services together",
            detail:
              "Helpful internal links guide visitors smoothly from exploring options to booking a consultation.",
          },
        ],
      },
      {
        heading: "Make contacting you quick on mobile phones",
        paragraphs: [
          "Most discovery searches happen on smartphones. Easy enquiry flows turn reading into real conversations.",
        ],
        points: [
          {
            title: "Keep forms short and mobile-friendly",
            detail:
              "Ask only for essential details (name, phone/email, service needed) so users finish in under a minute.",
          },
          {
            title: "Pre-fill services automatically",
            detail:
              "When someone clicks 'Enquire' from Summer Camp or App Development, select that service for them automatically.",
          },
          {
            title: "Provide instant WhatsApp or call options",
            detail:
              "Give busy principals and business owners a fast sticky bar option on mobile.",
          },
        ],
      },
    ],
    takeaways: [
      "Show clearly what you offer and who you help right at the top of the page.",
      "Make pages easy to read and fast to load on mobile phones.",
      "Keep enquiry forms short so visitors reach out without delay.",
    ],
  },
  {
    slug: "mobile-app-and-seo-website-features-that-convert-leads",
    category: "Tech",
    title: "What makes a mobile app or SEO website bring consistent leads",
    excerpt:
      "A simple checklist of speed, Google search setup, phone-friendly design, and ongoing tech support that help businesses grow online.",
    readTime: "5 min read",
    image: "/images/skill-design-prototyping.jpg",
    imageAlt:
      "Team collaborating on structured design, user flows, and interactive product prototypes",
    imageCaption: "App UX & Google Search Setup",
    relatedServiceHref: "/appweb#app-development",
    relatedServiceLabel: "App & Web Development",
    sections: [
      {
        heading: "Fast speed and smooth phone design come first",
        paragraphs: [
          "Nobody waits for a slow site to load. Clean code, properly compressed photos, and responsive grids across phones, tablets, and laptops keep visitors reading and improve Google rankings.",
        ],
        points: [
          {
            title: "Test every screen size cleanly",
            detail:
              "Check text size, button spacing, and image fit on both compact phones and wide desktop screens.",
          },
          {
            title: "Compress images without losing clarity",
            detail:
              "Fast-loading visuals make pages feel crisp on normal mobile data connections.",
          },
          {
            title: "Keep layout hierarchy steady",
            detail:
              "Clear fonts, readable contrast, and calm spacing reduce bounce rates immediately.",
          },
        ],
      },
      {
        heading: "Build Google search basics right from the start",
        paragraphs: [
          "Good search rankings come from clean technical foundations built directly into every page from day one—never pasted on at the end.",
        ],
        points: [
          {
            title: "Unique titles, keywords & descriptions",
            detail:
              "Every route should describe its exact service naturally so Google matches it to user searches.",
          },
          {
            title: "Structured JSON-LD schema & sitemaps",
            detail:
              "Organization, FAQ, Article, and Service schemas help search engines understand your full offerings cleanly.",
          },
          {
            title: "Fast, crawlable static pages",
            detail:
              "Pre-rendered HTML lets search engines index every service and guide reliably.",
          },
        ],
      },
      {
        heading: "Dependable support keeps apps running smoothly after launch",
        paragraphs: [
          "For schools, startups, and companies launching Android, iOS, or custom web apps, launch day is only step one. Ongoing updates keep your platform fast and dependable.",
        ],
        points: [
          {
            title: "Plan clean feature iterations",
            detail:
              "Start with core user flows, gather real feedback, and expand tools smoothly without breaking speed.",
          },
          {
            title: "Monitor forms and enquiry routing",
            detail:
              "Make sure every student, parent, or client submission reaches your team reliably.",
          },
          {
            title: "Rely on one supportive tech team",
            detail:
              "Consistent maintenance and follow-up ensure your website or app grows right alongside your organization.",
          },
        ],
      },
    ],
    takeaways: [
      "Optimize images and mobile layouts so every page loads smoothly on phones.",
      "Include clean titles, keywords, descriptions, and sitemaps on every page.",
      "Work with a tech team that supports updates and fixes long after launch.",
    ],
  },
];

export const blogCategories: Array<"All" | BlogCategory> = [
  "All",
  "Parenting",
  "Education",
  "Branding",
  "Tech",
];

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  return blogArticles.find((article) => article.slug === slug);
}
