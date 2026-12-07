/*
  All CV content for the site lives here. Edit this file to update it;
  index.html and assets/js/app.js only render it. The PDF has its own source in cv/index.html.
  Fields marked optional can be left out.
*/
window.CV = {
  name: "Bruno Silva",
  role: ".NET Lead & Senior Back-End Consultant",
  location: "Coimbra, Portugal",
  email: { user: "bruno.aj.silva", domain: "outlook.com" },
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/brunoajsilva/" },
    { label: "GitHub", url: "https://github.com/brunoajsilva" }
  ],
  summary: [
    ".NET Lead with 10+ years delivering web and back-end systems, currently leading back-end development across four business units at a private bank, in retail banking.",
    "I combine hands-on engineering with delivery planning and team leadership to ship reliable software at scale, from banking systems serving 2M+ customers to tools I build and publish on my own."
  ],
  current: { title: ".NET Lead", company: "ITSector", client: "Private bank, retail banking", since: "2023-01" },

  /* Skill groups: each group keeps its colour everywhere (sage, lavender, sand). */
  skills: {
    "Technologies": [".NET Core", "C#", "ASP.NET MVC", "SQL Server", "SingleStore", "Redis", "Kafka", "Azure", "WPF", "PHP", "JavaScript"],
    "Architecture": ["Micro-services", "Backend for Frontend", "Clean Architecture", "API-LED connectivity", "MVC", "MVVM"],
    "Methods & tools": ["Scrum", "Azure DevOps", "Git", "WordPress", "GitHub Actions"],
    "Personal projects": ["TypeScript", "Angular", "React", "Electron", "Roslyn", "MCP"]
  },

  /*
    Each position: sections (label + items) and stack (label -> list).
    An item can be a string or { text, sub: [...] }.
    "earlier: true" puts a company under "Earlier experience".
  */
  experience: [
    {
      company: "ITSector",
      client: "Private bank, retail banking",
      where: "Aveiro, Portugal · Hybrid",
      positions: [
        {
          title: ".NET Lead & Senior Back-End Consultant",
          start: "2023-01", end: null,
          summary: "Leading back-end development for the bank across four business units.",
          sections: [
            { label: "Key responsibilities", items: [
              "Leadership and coaching: lead and mentor back-end teams across four business units, keeping the engineering culture sharp and collaborative.",
              "Strategic delivery: bridge business needs and technical execution, owning estimations and roadmaps so releases land on time.",
              "Technical hiring: lead technical interviews to help scale the engineering team."
            ]},
            { label: "Core projects & architecture", items: [
              "Design and build the micro-services behind the bank's critical mobile flows, used by 2M+ customers: personal data maintenance, cards lifecycle, salary advances and personal savings products.",
              "Oversee and fine-tune existing services, from high-traffic branch ticketing to complex installment-based purchase flows.",
              "Build resilient systems with Backend for Frontend, Clean Architecture and API-led connectivity to keep the mobile experience seamless."
            ]}
          ],
          stack: {
            "Technologies": [".NET Core", "C#", "SQL Server", "SingleStore", "Redis", "Confluent Kafka"],
            "Patterns": ["Micro-services", "Backend for Frontend", "Clean Architecture", "API-LED connectivity"],
            "Tools": ["Scrum", "Azure DevOps", "Git"]
          }
        },
        {
          title: ".NET Back-End Consultant",
          start: "2021-04", end: "2022-12",
          summary: "Lead developer for the mobile app's core micro-services.",
          sections: [
            { label: "Key responsibilities", items: [
              "Led the design and build of the core micro-services behind the bank's mobile app, including the full logic for digital card products (requests, cancellations and limits) and personal savings.",
              "Owned the end-to-end development and maintenance of high-traffic services, keeping customer data management secure and scalable."
            ]}
          ],
          stack: {
            "Technologies": [".NET Core", "C#", "SQL Server", "Redis", "Kafka"],
            "Patterns": ["Micro-services", "Backend for Frontend", "Clean Architecture", "API-LED connectivity"],
            "Tools": ["Scrum", "Azure DevOps", "Git"]
          }
        }
      ]
    },
    {
      company: "Mythical Technologies",
      where: "Coimbra, Portugal",
      positions: [
        {
          title: "Technical Director & Project Manager",
          start: "2018-05", end: "2021-04",
          summary: "Head of the software department and lead developer of Traderline.",
          sections: [
            { label: "Key responsibilities", items: [
              "Technical leadership and strategy: headed the software department and introduced Agile from the ground up, from coaching and hiring to roadmaps and technical proposals.",
              "Strategic partnership with Betfair: aligned product goals so Traderline met the requirements of a global sports trading exchange.",
              "Product modernization: as lead developer, drove the complete redesign of the Traderline software and built its licensing and payment infrastructure, with secure gateways and automated invoicing.",
              "Infrastructure and reliability: ran the Azure-hosted infrastructure, focused on availability and scalability for a global user base.",
              "Hiring: owned the full technical recruitment cycle, from interviews to final decisions.",
              "Internship advisor for Informatics Engineering students, guiding them into professional software roles."
            ]}
          ],
          stack: {
            "Technologies": [".NET Core", "ASP.NET MVC", "C#", "SQL Server", "WPF", "HTML", "CSS", "JavaScript", "PHP", "Azure"],
            "Patterns": ["MVC", "MVVM", "Clean Architecture"],
            "Tools": ["Scrum", "Azure DevOps", "Git"]
          }
        }
      ]
    },
    {
      company: "Freelance",
      where: "Coimbra, Portugal · Remote",
      earlier: true,
      positions: [
        {
          title: "Full-Stack Web Developer",
          start: "2017", end: "2021",
          summary: "Company management platforms, e-commerce and simulators, end to end.",
          sections: [
            { label: "Main projects", items: [
              { text: "Company management web platform to run operations and HR:", sub: [
                "Employees and organizational structure",
                "Worksite and activity tracking",
                "Holidays, absences and on-call duty",
                "Daily activity registration and automated monthly performance and attendance reports"
              ]},
              { text: "Car loan simulator (WordPress plugin):", sub: [
                "Customer-facing tool to calculate installments and simulate financing",
                "Back-office panel to adjust rates and business parameters"
              ]},
              { text: "E-commerce and management platform for a cosmetics brand:", sub: [
                "Online store with secure payment integrations",
                "Drag-and-drop product and content management",
                "Affiliate program with performance tracking",
                "Live business reporting with interactive charts and tables"
              ]}
            ]},
            { label: "Also", items: [
              "Client collaboration and requirement gathering, software proposals, budget estimation, effort planning and delivery management."
            ]}
          ],
          stack: {
            "Technologies": [".NET Core", "ASP.NET MVC", "C#", "SQL Server", "HTML", "CSS", "JavaScript", "PHP"],
            "Tools": ["WordPress", "Visual Studio", "Git"]
          }
        }
      ]
    },
    {
      company: "TULALabs (Atlos)",
      where: "Coimbra, Portugal",
      earlier: true,
      positions: [
        {
          title: ".NET Web Developer",
          start: "2017-06", end: "2018-05",
          summary: "Industrial web platform for continuous monitoring.",
          sections: [
            { label: "Key responsibilities", items: [
              { text: "Developed an industrial web platform for continuous monitoring:", sub: [
                "Integration with IoT sensors",
                "Configurable processing of raw data into custom charts, heatmaps and data tables"
              ]}
            ]}
          ],
          stack: {
            "Technologies": ["C#", "ASP.NET MVC", "SQL Server", "HTML", "CSS", "JavaScript"],
            "Patterns": ["MVC"],
            "Tools": ["Asana", "Git"]
          }
        }
      ]
    },
    {
      company: "Micro I/O",
      where: "Aveiro, Portugal",
      earlier: true,
      positions: [
        {
          title: ".NET Web Developer",
          start: "2016-01", end: "2017-05",
          summary: "Full-stack web applications.",
          sections: [
            { label: "Key responsibilities", items: [
              { text: "Full-stack development of web applications:", sub: [
                "School management system",
                "Ticket-selling websites",
                "Product and business management and analysis platform"
              ]}
            ]}
          ],
          stack: {
            "Technologies": ["C#", "ASP.NET MVC", "SQL Server", "HTML", "CSS", "JavaScript"],
            "Patterns": ["MVC"],
            "Tools": ["Redmine", "TortoiseSVN", "Git"]
          }
        }
      ]
    },
    {
      company: "ISA – Intelligent Sensing Anywhere",
      where: "Coimbra, Portugal",
      earlier: true,
      positions: [
        {
          title: ".NET Web Developer (intern)",
          start: "2015-07", end: "2015-12",
          summary: "Internal platform with product monitoring tools.",
          sections: [
            { label: "Main role", items: ["Developed an internal platform with product monitoring tools."] }
          ],
          stack: {
            "Technologies": ["C#", "ASP.NET MVC", "SQL Server", "HTML", "CSS", "JavaScript"],
            "Patterns": ["MVC"],
            "Tools": ["JIRA", "TortoiseSVN"]
          }
        }
      ]
    },
    {
      company: "Tredu – Tampere Vocational College",
      where: "Tampere, Finland",
      earlier: true,
      positions: [
        {
          title: "Web Developer & Graphic Designer (intern)",
          start: "2014-05", end: "2014-06",
          summary: "International internship for top vocational students.",
          sections: [
            { label: "Context", items: ["Selected for an international program that sends some of the best-graded vocational students to do their final internship abroad."] },
            { label: "Main role", items: ["Designed the school's visual resources: logos, banners and flyers."] }
          ],
          stack: { "Tools": ["Photoshop", "Illustrator"] }
        }
      ]
    },
    {
      company: "Tecnisign",
      where: "Coimbra, Portugal",
      earlier: true,
      positions: [
        {
          title: "Web Developer (intern)",
          start: "2014-02", end: "2014-05",
          summary: "WordPress websites, templates and custom plugins.",
          sections: [
            { label: "Main role", items: [
              { text: "Built websites on WordPress:", sub: ["Website content", "Customization of existing templates", "Tailor-made plugins"] }
            ]}
          ],
          stack: {
            "Technologies": ["HTML", "CSS", "JavaScript", "PHP"],
            "Tools": ["WordPress"]
          }
        }
      ]
    }
  ],

  openSource: [
    {
      name: "Claude for Visual Studio",
      repo: "brunoajsilva/claude-for-visual-studio",
      tagline: "Claude Code inside Visual Studio 2022 and 2026.",
      description: "An unofficial Visual Studio extension that runs your installed Claude Code CLI and gives it a home in the IDE: a chat tool window, edits reviewed in Visual Studio's own diff viewer, action approvals and a view for parallel agents. Claude can also use Visual Studio itself — Roslyn navigation, builds, tests and the debugger — through an MCP server that runs inside the extension.",
      stack: ["VSIX", "Roslyn", "MCP", "HTML/CSS/JS", "GitHub Actions"],
      license: "MIT",
      tabs: [
        {
          label: "Features",
          items: [
            "Chat tool window with Markdown, syntax highlighting and streaming output, in Dark, Light and Blue themes.",
            "Edits open in Visual Studio's diff viewer; approve once, for the session, or deny with a note.",
            "Parallel agents with their own colour and lane, a live timeline of tool calls, tokens and duration.",
            "Overview panel: plan limits or cost budgets, items waiting for you, prompt-cache countdown and context usage.",
            "Quick Actions (Ctrl+.) to fix or explain errors, explain a selection or write tests for it.",
            "One click sends an exception, its stack and locals from the debugger to Claude.",
            "Drafts commit messages and pull request descriptions for GitHub and Azure DevOps.",
            "UI in English and Portuguese (Portugal)."
          ]
        },
        {
          label: "Visual Studio tools",
          items: [
            "14 tools exposed to Claude, including get_diagnostics, build, run_tests, find_references, rename_symbol and debug_evaluate.",
            "Read-only tools run without prompts; run_tests and debug_evaluate ask first.",
            "After edits, it builds and runs the tests and can send failures back to Claude, up to two attempts.",
            "Token savings: outline-first reading, Roslyn-based refactoring and “never read” patterns for generated files."
          ]
        },
        {
          label: "How it works",
          items: [
            "The extension runs the local Claude Code CLI; it never calls a model itself.",
            "The MCP tools run in-process inside Visual Studio, with no extra process or port.",
            "Every push to main publishes a GitHub release with the VSIX and updates a gallery feed on GitHub Pages, so installed copies are told about new versions."
          ]
        }
      ]
    },
    {
      name: "Developer SecondBrain",
      repo: "brunoajsilva/developer-second-brain",
      tagline: "Docs and kanban boards as plain Markdown files.",
      description: "A desktop app for notes and boards that keeps everything as Markdown files in folders you choose, so a vault can live on any sync drive and be shared with a team. Built as a tested, framework-free core with Electron and React on top.",
      stack: ["TypeScript", "Electron", "React", "Vite", "Vitest", "GitHub Actions"],
      license: "MIT",
      tabs: [
        {
          label: "Features",
          items: [
            "Several vaults: a personal one and any number of shared ones, each just a folder.",
            "Pages with sub-pages and pasted images, and boards whose cards are one Markdown file each.",
            "Full-text search, [[backlinks]] and a command palette (Ctrl/⌘+K).",
            "Quick capture from anywhere with a global shortcut.",
            "Detects the conflict copies sync drives create and lists them for review.",
            "Everything deleted goes to a recoverable trash."
          ]
        },
        {
          label: "Architecture",
          items: [
            "core/: a pure Node domain layer with no Electron — atomic writes with conflict detection, safe paths, search index, ordering keys — fully unit tested.",
            "The React renderer never touches the file system: each call is one typed IPC request handled by an AppService.",
            "Errors come back as typed results (conflict, invalid, missing, permission) instead of exceptions.",
            "Hardened Electron: context isolation, sandbox, a Content-Security-Policy and a vault:// protocol confined to the vault.",
            "Automatic migration of vaults created by v0.1."
          ]
        },
        {
          label: "Delivery",
          items: [
            "GitHub Actions builds on Windows and macOS runners on every push to main.",
            "Bumping the version tags the commit and publishes a release automatically.",
            "Ships a self-updating Windows installer, a portable .exe and macOS .dmg builds for Apple Silicon and Intel.",
            "One-line install scripts for Windows (PowerShell) and macOS/Linux, plus a secondbrain terminal command."
          ]
        }
      ]
    }
  ],

  independentProjects: [
    {
      name: "Contas à Vida",
      url: "https://contasavida.pt",
      kind: "Independent project · since Jun 2026",
      start: "2026-06",
      tagline: "See the real impact of your financial decisions.",
      description: "A free, privacy-first platform that helps people visualize the real impact of their financial decisions: a clear, simple view of their financial life, without complexity, cost or giving up their data.",
      stack: ["Angular", "TypeScript", "Reactive state management", "Component-driven architecture", "Technical SEO"],
      tabs: [
        { label: "Ownership", items: [
          "Conceived, designed, built and maintain the whole platform, from product strategy and UX to engineering, deployment and growth."
        ]},
        { label: "Domain", items: [
          "Models complex rules from Portuguese social security and tax regulations, turning dense legal frameworks into clear, interactive tools."
        ]},
        { label: "Privacy", items: [
          "All user data is processed in the browser. Nothing is stored and nothing leaves the device, a deliberate choice to put user trust before data collection."
        ]}
      ]
    }
  ],

  education: [
    { school: "Instituto Superior de Engenharia de Coimbra", degree: "Bachelor’s in Informatics Engineering", when: "Ongoing" },
    { school: "Specialization in Software Development", degree: "Level 5 (CET)", when: "2015" }
  ],

  languages: ["Portuguese", "English"],
  updated: "December 2026"
};
