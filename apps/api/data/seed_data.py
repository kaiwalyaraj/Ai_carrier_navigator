# Seed dataset containing 45+ comprehensive career roles across STEM, Healthcare, Business, Law, Design, and Humanities
# Along with subjects, competencies, verified 100% free OER resources, and capstone evidence projects.

OER_RESOURCES = [
    # Computer Science, Web & Cloud
    {
        "id": "res-cs-01",
        "skill_id": "sk-html-css",
        "title": "Responsive Web Design Certification",
        "provider": "FREECODECAMP",
        "deep_link_url": "https://www.freecodecamp.org/learn/2022/responsive-web-design/",
        "duration_hours": 30.0,
        "format_type": "INTERACTIVE_SANDBOX",
        "difficulty_level": "BEGINNER",
        "is_free": True,
        "description": "Learn HTML5, modern CSS flexbox, grid, and build 5 responsive web projects."
    },
    {
        "id": "res-cs-02",
        "skill_id": "sk-js-foundations",
        "title": "JavaScript Algorithms and Data Structures",
        "provider": "FREECODECAMP",
        "deep_link_url": "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/",
        "duration_hours": 40.0,
        "format_type": "INTERACTIVE_SANDBOX",
        "difficulty_level": "BEGINNER",
        "is_free": True,
        "description": "ES6 syntax, functional programming, OOP, and algorithmic problem solving in JS."
    },
    {
        "id": "res-cs-03",
        "skill_id": "sk-cs50x",
        "title": "CS50's Introduction to Computer Science",
        "provider": "HARVARD_CS50",
        "deep_link_url": "https://cs50.harvard.edu/x/",
        "duration_hours": 60.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "BEGINNER",
        "is_free": True,
        "description": "David J. Malan's world-renowned introduction to algorithmic thinking, C, Python, SQL, and memory."
    },
    {
        "id": "res-cs-04",
        "skill_id": "sk-react-next",
        "title": "Next.js App Router Official Interactive Learn",
        "provider": "FREECODECAMP",
        "deep_link_url": "https://nextjs.org/learn",
        "duration_hours": 15.0,
        "format_type": "INTERACTIVE_SANDBOX",
        "difficulty_level": "INTERMEDIATE",
        "is_free": True,
        "description": "Server Components, Server Actions, Dynamic Routes, Optimistic UI, and Database mutations."
    },
    {
        "id": "res-cs-05",
        "skill_id": "sk-backend-fastapi",
        "title": "FastAPI Full Course & Production Deployment",
        "provider": "FREECODECAMP",
        "deep_link_url": "https://fastapi.tiangolo.com/tutorial/",
        "duration_hours": 18.0,
        "format_type": "PROJECT_TUTORIAL",
        "difficulty_level": "INTERMEDIATE",
        "is_free": True,
        "description": "Async API routing, Pydantic V2 validation, JWT authentication, and Docker deployment."
    },
    {
        "id": "res-cs-06",
        "skill_id": "sk-sql-databases",
        "title": "Relational Databases & SQL Masterclass",
        "provider": "KHAN_ACADEMY",
        "deep_link_url": "https://www.khanacademy.org/computing/computer-programming/sql",
        "duration_hours": 12.0,
        "format_type": "INTERACTIVE_SANDBOX",
        "difficulty_level": "BEGINNER",
        "is_free": True,
        "description": "Schema normalization, primary/foreign keys, joins, subqueries, and aggregation queries."
    },
    {
        "id": "res-cs-07",
        "skill_id": "sk-git-devops",
        "title": "Git & GitHub Version Control Essentials",
        "provider": "FREECODECAMP",
        "deep_link_url": "https://www.freecodecamp.org/news/git-and-github-crash-course/",
        "duration_hours": 8.0,
        "format_type": "PROJECT_TUTORIAL",
        "difficulty_level": "BEGINNER",
        "is_free": True,
        "description": "Branching strategies, merge conflict resolution, pull request workflows, and GitHub Actions CI/CD."
    },
    {
        "id": "res-cs-08",
        "skill_id": "sk-dsa-advanced",
        "title": "NPTEL: Data Structures and Algorithms by IIT Madras",
        "provider": "NPTEL",
        "deep_link_url": "https://nptel.ac.in/courses/106106127",
        "duration_hours": 45.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "ADVANCED",
        "is_free": True,
        "description": "Tree balancing (AVL, Red-Black), Graph traversal (Dijkstra, Bellman-Ford), and dynamic programming."
    },
    {
        "id": "res-cloud-01",
        "skill_id": "sk-cloud-k8s-terraform",
        "title": "Kubernetes & Cloud Infrastructure Foundations",
        "provider": "FREECODECAMP",
        "deep_link_url": "https://www.freecodecamp.org/news/the-kubernetes-handbook/",
        "duration_hours": 32.0,
        "format_type": "PROJECT_TUTORIAL",
        "difficulty_level": "INTERMEDIATE",
        "is_free": True,
        "description": "Container orchestration, ingress controllers, Helm charts, and Terraform declarative infrastructure."
    },
    {
        "id": "res-mob-01",
        "skill_id": "sk-mobile-systems",
        "title": "Stanford CS193p: Developing Apps for iOS & Android Kotlin Foundations",
        "provider": "MIT_OCW",
        "deep_link_url": "https://cs193p.sites.stanford.edu/",
        "duration_hours": 45.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "INTERMEDIATE",
        "is_free": True,
        "description": "SwiftUI, Jetpack Compose, reactive UI state machines, and native device sensor APIs."
    },

    # Mathematics & AI Foundations
    {
        "id": "res-math-01",
        "skill_id": "sk-linear-algebra",
        "title": "Essence of Linear Algebra",
        "provider": "YOUTUBE_EDU",
        "deep_link_url": "https://www.3blue1brown.com/topics/linear-algebra",
        "duration_hours": 10.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "INTERMEDIATE",
        "is_free": True,
        "description": "Grant Sanderson's geometric intuition for vectors, matrices, dot/cross products, eigenvalues, and transformations."
    },
    {
        "id": "res-math-02",
        "skill_id": "sk-calculus-multivar",
        "title": "MIT 18.02 Multivariable Calculus",
        "provider": "MIT_OCW",
        "deep_link_url": "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/",
        "duration_hours": 50.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "ADVANCED",
        "is_free": True,
        "description": "Partial derivatives, gradient vectors, optimization, Lagrange multipliers, double and triple integrals."
    },
    {
        "id": "res-math-03",
        "skill_id": "sk-prob-stats",
        "title": "StatQuest: Machine Learning & Statistics Fundamentals",
        "provider": "YOUTUBE_EDU",
        "deep_link_url": "https://statquest.org/video-index/",
        "duration_hours": 20.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "BEGINNER",
        "is_free": True,
        "description": "Josh Starmer breaks down distributions, p-values, Bayes theorem, PCA, and regression step-by-step."
    },
    {
        "id": "res-ai-01",
        "skill_id": "sk-machine-learning",
        "title": "Stanford CS229: Machine Learning (Andrew Ng)",
        "provider": "MIT_OCW",
        "deep_link_url": "https://see.stanford.edu/Course/CS229",
        "duration_hours": 55.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "ADVANCED",
        "is_free": True,
        "description": "Supervised learning, SVMs, kernels, clustering, EM algorithm, and reinforcement learning foundations."
    },
    {
        "id": "res-ai-02",
        "skill_id": "sk-deep-learning",
        "title": "Neural Networks: Zero to Hero by Andrej Karpathy",
        "provider": "YOUTUBE_EDU",
        "deep_link_url": "https://karpathy.ai/zero-to-hero.html",
        "duration_hours": 25.0,
        "format_type": "PROJECT_TUTORIAL",
        "difficulty_level": "ADVANCED",
        "is_free": True,
        "description": "Build micrograd, makemore, and GPT transformer architectures from scratch in raw Python."
    },
    {
        "id": "res-ai-03",
        "skill_id": "sk-pytorch-nlp",
        "title": "Hugging Face Deep Learning & Transformer Course",
        "provider": "FREECODECAMP",
        "deep_link_url": "https://huggingface.co/learn/nlp-course/",
        "duration_hours": 30.0,
        "format_type": "INTERACTIVE_SANDBOX",
        "difficulty_level": "INTERMEDIATE",
        "is_free": True,
        "description": "Tokenization, fine-tuning LLMs, RAG pipelines, and embedding models with PyTorch and Transformers."
    },

    # Astrophysics & Space Sciences
    {
        "id": "res-astro-01",
        "skill_id": "sk-astrophysics-sim",
        "title": "MIT 8.282J Introduction to Astronomy & Astrophysics",
        "provider": "MIT_OCW",
        "deep_link_url": "https://ocw.mit.edu/courses/8-282j-introduction-to-astronomy-spring-2006/",
        "duration_hours": 45.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "INTERMEDIATE",
        "is_free": True,
        "description": "Celestial mechanics, orbital determination, stellar atmospheres, black holes, cosmology, and planetary systems."
    },
    {
        "id": "res-astro-02",
        "skill_id": "sk-quantum-relativity",
        "title": "MIT 8.033 Relativity & Modern Gravitation",
        "provider": "MIT_OCW",
        "deep_link_url": "https://ocw.mit.edu/courses/8-033-relativity-fall-2006/",
        "duration_hours": 50.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "ADVANCED",
        "is_free": True,
        "description": "Special relativity, Lorentz transformations, four-vectors, equivalence principle, and gravitational red shift."
    },
    {
        "id": "res-space-01",
        "skill_id": "sk-space-propulsion",
        "title": "MIT 16.512 Rocket Propulsion",
        "provider": "MIT_OCW",
        "deep_link_url": "https://ocw.mit.edu/courses/16-512-rocket-propulsion-fall-2005/",
        "duration_hours": 42.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "ADVANCED",
        "is_free": True,
        "description": "Chemical and electric rocket propulsion, nozzle thermodynamics, Hall thrusters, and staging physics."
    },
    {
        "id": "res-space-02",
        "skill_id": "sk-satellite-remote-sensing",
        "title": "NASA ARSET Fundamentals of Remote Sensing",
        "provider": "YOUTUBE_EDU",
        "deep_link_url": "https://appliedsciences.nasa.gov/get-involved/training/english/arset-fundamentals-remote-sensing",
        "duration_hours": 24.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "INTERMEDIATE",
        "is_free": True,
        "description": "Optical, SAR, and LiDAR satellite data processing for climate, agriculture, and urban infrastructure."
    },

    # Robotics, Hardware & Semiconductors
    {
        "id": "res-rob-01",
        "skill_id": "sk-microcontrollers-c",
        "title": "Embedded Systems Programming in C",
        "provider": "NPTEL",
        "deep_link_url": "https://nptel.ac.in/courses/106105193",
        "duration_hours": 40.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "INTERMEDIATE",
        "is_free": True,
        "description": "ARM Cortex architecture, GPIO, timers, interrupts, ADC/PWM, and sensor interfacing via I2C/SPI."
    },
    {
        "id": "res-rob-02",
        "skill_id": "sk-ros2-control",
        "title": "Robot Operating System (ROS 2) Humble Basics",
        "provider": "FREECODECAMP",
        "deep_link_url": "https://docs.ros.org/en/humble/Tutorials.html",
        "duration_hours": 35.0,
        "format_type": "PROJECT_TUTORIAL",
        "difficulty_level": "INTERMEDIATE",
        "is_free": True,
        "description": "Nodes, topics, services, actions, URDF robot modeling, Gazebo physics simulation, and Nav2."
    },
    {
        "id": "res-rob-03",
        "skill_id": "sk-control-systems",
        "title": "MIT 2.004 Dynamics and Control II",
        "provider": "MIT_OCW",
        "deep_link_url": "https://ocw.mit.edu/courses/2-004-dynamics-and-control-ii-spring-2008/",
        "duration_hours": 45.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "ADVANCED",
        "is_free": True,
        "description": "PID controllers, root locus, Bode frequency response, state-space representations, and stability criteria."
    },
    {
        "id": "res-semi-01",
        "skill_id": "sk-semiconductor-vlsi",
        "title": "MIT 6.002 Circuits and Electronics & VLSI Fundamentals",
        "provider": "MIT_OCW",
        "deep_link_url": "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/",
        "duration_hours": 50.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "ADVANCED",
        "is_free": True,
        "description": "MOSFET transistor modeling, digital logic gates, CMOS inverter layouts, and Verilog HDL synthesis."
    },
    {
        "id": "res-human-01",
        "skill_id": "sk-humanoid-locomotion",
        "title": "UC Berkeley CS285: Deep Reinforcement Learning",
        "provider": "YOUTUBE_EDU",
        "deep_link_url": "https://rail.eecs.berkeley.edu/deeprlcourse/",
        "duration_hours": 48.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "ADVANCED",
        "is_free": True,
        "description": "Policy gradients, Actor-Critic algorithms, model-based RL, and Isaac Gym locomotion physics simulation."
    },

    # Biology, Medicine & Biotechnology
    {
        "id": "res-bio-01",
        "skill_id": "sk-molecular-genetics",
        "title": "Khan Academy: Molecular Biology & Heredity",
        "provider": "KHAN_ACADEMY",
        "deep_link_url": "https://www.khanacademy.org/science/biology/gene-expression-central-dogma",
        "duration_hours": 18.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "BEGINNER",
        "is_free": True,
        "description": "DNA replication, transcription, translation, CRISPR gene editing mechanisms, and Mendelian inheritance."
    },
    {
        "id": "res-bio-02",
        "skill_id": "sk-bioinformatics-python",
        "title": "Bioinformatics Algorithms (Rosalind Track)",
        "provider": "FREECODECAMP",
        "deep_link_url": "https://rosalind.info/problems/locations/",
        "duration_hours": 40.0,
        "format_type": "INTERACTIVE_SANDBOX",
        "difficulty_level": "INTERMEDIATE",
        "is_free": True,
        "description": "Genome sequencing assembly, motif finding, dynamic programming sequence alignment (Needleman-Wunsch)."
    },
    {
        "id": "res-bio-03",
        "skill_id": "sk-structural-bio",
        "title": "NPTEL: Biomolecular Structure and Function by IISc Bangalore",
        "provider": "NPTEL",
        "deep_link_url": "https://nptel.ac.in/courses/104108112",
        "duration_hours": 35.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "ADVANCED",
        "is_free": True,
        "description": "Protein secondary/tertiary structures, Ramachandran plot, AlphaFold 3 prediction methods, and ligand docking."
    },
    {
        "id": "res-med-01",
        "skill_id": "sk-med-imaging-dl",
        "title": "Stanford CS345: Machine Learning for Healthcare & Medical Imaging",
        "provider": "MIT_OCW",
        "deep_link_url": "https://stanfordmlgroup.github.io/",
        "duration_hours": 36.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "ADVANCED",
        "is_free": True,
        "description": "3D CT/MRI convolutional segmentation, pathology slide analysis, and clinical diagnostic AI calibration."
    },
    {
        "id": "res-neuro-01",
        "skill_id": "sk-neurotech-bci",
        "title": "MIT 9.00 Introduction to Psychological & Brain Sciences",
        "provider": "MIT_OCW",
        "deep_link_url": "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/",
        "duration_hours": 40.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "INTERMEDIATE",
        "is_free": True,
        "description": "Neural signal processing, EEG spike sorting, synaptic plasticity, and brain-machine interface decoding."
    },

    # Cybersecurity, Quantum & CleanTech
    {
        "id": "res-sec-01",
        "skill_id": "sk-cyber-security-ops",
        "title": "MIT 6.858 Computer Systems Security",
        "provider": "MIT_OCW",
        "deep_link_url": "https://ocw.mit.edu/courses/6-858-computer-systems-security-fall-2014/",
        "duration_hours": 45.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "ADVANCED",
        "is_free": True,
        "description": "Buffer overflows, privilege separation, cryptographic protocols, side-channel attacks, and zero-trust policies."
    },
    {
        "id": "res-quant-01",
        "skill_id": "sk-quantum-computing",
        "title": "Qiskit Global Summer School: Quantum Algorithms & Hardware",
        "provider": "FREECODECAMP",
        "deep_link_url": "https://qiskit.org/learn/",
        "duration_hours": 35.0,
        "format_type": "INTERACTIVE_SANDBOX",
        "difficulty_level": "ADVANCED",
        "is_free": True,
        "description": "Qubit superposition, quantum teleportation, Grover search, Shor's algorithm, and VQE on real quantum hardware."
    },
    {
        "id": "res-env-01",
        "skill_id": "sk-renewable-energy",
        "title": "MIT 8.21 The Physics of Energy",
        "provider": "MIT_OCW",
        "deep_link_url": "https://ocw.mit.edu/courses/8-21-the-physics-of-energy-fall-2009/",
        "duration_hours": 45.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "ADVANCED",
        "is_free": True,
        "description": "Thermodynamics of photovoltaic cells, wind turbine aerodynamics, battery chemistry, and grid storage."
    },
    {
        "id": "res-env-02",
        "skill_id": "sk-battery-tech",
        "title": "NPTEL: Electrochemical Energy Storage (IIT Kharagpur)",
        "provider": "NPTEL",
        "deep_link_url": "https://nptel.ac.in/courses/113105102",
        "duration_hours": 30.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "INTERMEDIATE",
        "is_free": True,
        "description": "Lithium-ion chemistries, solid-state electrolytes, degradation mechanisms, and battery management systems."
    },

    # Finance, Business, Economics & Law
    {
        "id": "res-fin-01",
        "skill_id": "sk-quant-finance-econ",
        "title": "MIT 18.S096 Mathematical Applications in Finance",
        "provider": "MIT_OCW",
        "deep_link_url": "https://ocw.mit.edu/courses/18-s096-mathematical-applications-in-financial-econometrics-fall-2013/",
        "duration_hours": 40.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "ADVANCED",
        "is_free": True,
        "description": "Black-Scholes option pricing, stochastic calculus, portfolio optimization, risk hedging, and algorithmic execution."
    },
    {
        "id": "res-econ-01",
        "skill_id": "sk-behavioral-economics",
        "title": "Yale Financial Markets with Prof. Robert Shiller",
        "provider": "YOUTUBE_EDU",
        "deep_link_url": "https://oyc.yale.edu/economics/econ-252",
        "duration_hours": 38.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "INTERMEDIATE",
        "is_free": True,
        "description": "Behavioral economics, market psychology, game theory, risk management, and financial innovation."
    },
    {
        "id": "res-law-01",
        "skill_id": "sk-legal-tech-nlp",
        "title": "Stanford CodeX: Computational Law & Legal Informatics",
        "provider": "MIT_OCW",
        "deep_link_url": "https://law.stanford.edu/codex-the-stanford-center-for-legal-informatics/",
        "duration_hours": 28.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "INTERMEDIATE",
        "is_free": True,
        "description": "Legal contract analysis with NLP, automated regulatory compliance, smart contract audit, and AI ethics policy."
    },
    {
        "id": "res-strat-01",
        "skill_id": "sk-corporate-strategy",
        "title": "MIT 15.010 Economic Analysis for Business Decisions",
        "provider": "MIT_OCW",
        "deep_link_url": "https://ocw.mit.edu/courses/15-010-economic-analysis-for-business-decisions-fall-2004/",
        "duration_hours": 35.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "INTERMEDIATE",
        "is_free": True,
        "description": "Competitive strategy, market pricing power, unit economics, supply chain dynamics, and corporate valuation."
    },

    # Design, Gaming & Creative Tech
    {
        "id": "res-des-01",
        "skill_id": "sk-ui-ux-design",
        "title": "Google UX Design Professional Track Open Modules",
        "provider": "YOUTUBE_EDU",
        "deep_link_url": "https://www.figma.com/resource-library/design-basics/",
        "duration_hours": 25.0,
        "format_type": "PROJECT_TUTORIAL",
        "difficulty_level": "BEGINNER",
        "is_free": True,
        "description": "Figma auto-layout, design tokens, visual hierarchy, typography scales, wireframing, and user testing."
    },
    {
        "id": "res-des-02",
        "skill_id": "sk-threejs-shaders",
        "title": "Three.js Journey & WebGL Shader Foundations",
        "provider": "FREECODECAMP",
        "deep_link_url": "https://threejs.org/manual/",
        "duration_hours": 30.0,
        "format_type": "INTERACTIVE_SANDBOX",
        "difficulty_level": "INTERMEDIATE",
        "is_free": True,
        "description": "3D scenes, cameras, lighting, materials, GLSL fragment shaders, particle systems, and canvas performance."
    },
    {
        "id": "res-game-01",
        "skill_id": "sk-game-unreal-cpp",
        "title": "Unreal Engine 5 C++ Developer Masterclass",
        "provider": "FREECODECAMP",
        "deep_link_url": "https://www.freecodecamp.org/news/how-to-make-video-games-in-unreal-engine-5/",
        "duration_hours": 42.0,
        "format_type": "PROJECT_TUTORIAL",
        "difficulty_level": "INTERMEDIATE",
        "is_free": True,
        "description": "Actor component patterns, real-time physics collisions, Lumen global illumination, and Niagara particle VFX."
    },

    # High School Foundation Courses (CBSE/ICSE/IB/Cambridge)
    {
        "id": "res-hs-01",
        "skill_id": "sk-cbse-math-10",
        "title": "Khan Academy: Grade 10 Mathematics (CBSE/NCERT)",
        "provider": "KHAN_ACADEMY",
        "deep_link_url": "https://www.khanacademy.org/math/in-in-grade-10-ncert",
        "duration_hours": 40.0,
        "format_type": "INTERACTIVE_SANDBOX",
        "difficulty_level": "BEGINNER",
        "is_free": True,
        "description": "Quadratic equations, arithmetic progressions, trigonometry, coordinate geometry, and surface areas."
    },
    {
        "id": "res-hs-02",
        "skill_id": "sk-cbse-phys-11",
        "title": "Khan Academy: Class 11 Physics",
        "provider": "KHAN_ACADEMY",
        "deep_link_url": "https://www.khanacademy.org/science/in-in-class11th-physics",
        "duration_hours": 50.0,
        "format_type": "VIDEO_SERIES",
        "difficulty_level": "INTERMEDIATE",
        "is_free": True,
        "description": "Kinematics, Newton's laws, work-energy theorem, rotational mechanics, and gravitation."
    }
]

COMPETENCIES = [
    # Foundational High School Level
    {
        "id": "sk-cbse-math-10",
        "slug": "cbse-math-10",
        "title": "Grade 10 Foundation Mathematics",
        "domain": "MATHEMATICS",
        "bloom_level": 2,
        "description": "Core algebraic logic, polynomials, trigonometry, and coordinate geometry.",
        "resources": ["res-hs-01"]
    },
    {
        "id": "sk-cbse-phys-11",
        "slug": "physics-mechanics-11",
        "title": "Classical Mechanics & Dynamics",
        "domain": "PHYSICS",
        "bloom_level": 3,
        "description": "Vectors, kinematics, work-energy, rotational dynamics, and Newton's laws.",
        "resources": ["res-hs-02"]
    },
    {
        "id": "sk-html-css",
        "slug": "html-css-web",
        "title": "HTML5 & Modern CSS Layouts",
        "domain": "COMPUTER_SCIENCE",
        "bloom_level": 2,
        "description": "Semantic markup, CSS Flexbox, Grid, accessibility standards, and responsive viewports.",
        "resources": ["res-cs-01"]
    },
    {
        "id": "sk-js-foundations",
        "slug": "javascript-foundations",
        "title": "JavaScript (ES6+) & DOM Logic",
        "domain": "COMPUTER_SCIENCE",
        "bloom_level": 3,
        "description": "Event loops, asynchronous promises/async-await, closures, functional array methods.",
        "resources": ["res-cs-02"]
    },
    {
        "id": "sk-cs50x",
        "slug": "algorithmic-thinking-c-python",
        "title": "Algorithmic Thinking & Memory Architecture",
        "domain": "COMPUTER_SCIENCE",
        "bloom_level": 3,
        "description": "Pointers, data structures, recursion, time complexity Big-O analysis.",
        "resources": ["res-cs-03"]
    },
    {
        "id": "sk-react-next",
        "slug": "react-nextjs-framework",
        "title": "React 19 & Next.js App Router Architecture",
        "domain": "COMPUTER_SCIENCE",
        "bloom_level": 4,
        "description": "Component lifecycle, client/server boundaries, state hydration, and server actions.",
        "resources": ["res-cs-04"]
    },
    {
        "id": "sk-backend-fastapi",
        "slug": "fastapi-backend-python",
        "title": "Asynchronous Backend APIs (FastAPI)",
        "domain": "COMPUTER_SCIENCE",
        "bloom_level": 4,
        "description": "REST endpoints, ASGI concurrency, Pydantic type contracts, JWT security.",
        "resources": ["res-cs-05"]
    },
    {
        "id": "sk-sql-databases",
        "slug": "relational-databases-sql",
        "title": "Relational Databases & SQL Schema Design",
        "domain": "COMPUTER_SCIENCE",
        "bloom_level": 3,
        "description": "ACID properties, indexing strategies, normalization, joins, and migrations.",
        "resources": ["res-cs-06"]
    },
    {
        "id": "sk-git-devops",
        "slug": "git-ci-cd-deployment",
        "title": "Git Version Control & CI/CD Pipelines",
        "domain": "COMPUTER_SCIENCE",
        "bloom_level": 3,
        "description": "Pull requests, GitHub Actions workflows, Docker containerization, cloud hosting.",
        "resources": ["res-cs-07"]
    },
    {
        "id": "sk-dsa-advanced",
        "slug": "dsa-graph-algorithms",
        "title": "Data Structures & Graph Algorithms",
        "domain": "COMPUTER_SCIENCE",
        "bloom_level": 5,
        "description": "Topological sorting, Dijkstra pathfinding, dynamic programming, and tree traversals.",
        "resources": ["res-cs-08"]
    },
    {
        "id": "sk-cloud-k8s-terraform",
        "slug": "cloud-kubernetes-terraform",
        "title": "Cloud Infrastructure & Kubernetes Orchestration",
        "domain": "COMPUTER_SCIENCE",
        "bloom_level": 4,
        "description": "Declarative multi-cloud Terraform modules, Helm charts, distributed tracing, and service meshes.",
        "resources": ["res-cloud-01"]
    },
    {
        "id": "sk-mobile-systems",
        "slug": "mobile-swiftui-jetpack",
        "title": "Mobile Systems & Reactive UI (iOS/Android)",
        "domain": "COMPUTER_SCIENCE",
        "bloom_level": 4,
        "description": "SwiftUI and Jetpack Compose declarative architectures, offline SQLite caching, and device sensors.",
        "resources": ["res-mob-01"]
    },

    # AI & Mathematics
    {
        "id": "sk-linear-algebra",
        "slug": "linear-algebra-matrices",
        "title": "Linear Algebra & Vector Spaces",
        "domain": "MATHEMATICS",
        "bloom_level": 3,
        "description": "Matrix transformations, dot products, span, basis, eigenvalues, and SVD decomposition.",
        "resources": ["res-math-01"]
    },
    {
        "id": "sk-calculus-multivar",
        "slug": "multivariable-calculus",
        "title": "Multivariable Calculus & Optimization",
        "domain": "MATHEMATICS",
        "bloom_level": 4,
        "description": "Partial derivatives, gradient descent, Jacobians, Hessians, and saddle points.",
        "resources": ["res-math-02"]
    },
    {
        "id": "sk-prob-stats",
        "slug": "probability-statistics",
        "title": "Probability & Bayesian Statistical Inference",
        "domain": "MATHEMATICS",
        "bloom_level": 3,
        "description": "Probability distributions, expected value, hypothesis testing, and maximum likelihood.",
        "resources": ["res-math-03"]
    },
    {
        "id": "sk-machine-learning",
        "slug": "machine-learning-algorithms",
        "title": "Statistical Machine Learning",
        "domain": "ARTIFICIAL_INTELLIGENCE",
        "bloom_level": 4,
        "description": "Linear/logistic regression, decision trees, SVMs, cross-validation, and ROC-AUC.",
        "resources": ["res-ai-01"]
    },
    {
        "id": "sk-deep-learning",
        "slug": "deep-learning-transformers",
        "title": "Deep Neural Networks & Transformers",
        "domain": "ARTIFICIAL_INTELLIGENCE",
        "bloom_level": 5,
        "description": "Backpropagation math, attention mechanisms, CNNs, multi-head self-attention.",
        "resources": ["res-ai-02"]
    },
    {
        "id": "sk-pytorch-nlp",
        "slug": "nlp-rag-llms",
        "title": "NLP, RAG Systems & Vector Embeddings",
        "domain": "ARTIFICIAL_INTELLIGENCE",
        "bloom_level": 4,
        "description": "Vector similarity search (HNSW/Cosine), langchain/llamaindex, fine-tuning.",
        "resources": ["res-ai-03"]
    },

    # Astrophysics & Space Sciences
    {
        "id": "sk-astrophysics-sim",
        "slug": "computational-astrophysics-nbody",
        "title": "Computational Astrophysics & N-Body Simulations",
        "domain": "ASTROPHYSICS",
        "bloom_level": 4,
        "description": "Gravitational dynamics, stellar evolution modeling, orbital resonance, and radio astronomy data reduction.",
        "resources": ["res-astro-01"]
    },
    {
        "id": "sk-quantum-relativity",
        "slug": "relativity-quantum-cosmology",
        "title": "General Relativity & Quantum Cosmology",
        "domain": "PHYSICS",
        "bloom_level": 5,
        "description": "Spacetime curvature, Friedmann cosmological equations, dark matter halos, and gravitational wave detection.",
        "resources": ["res-astro-02"]
    },
    {
        "id": "sk-space-propulsion",
        "slug": "rocket-propulsion-trajectories",
        "title": "Spacecraft Propulsion & Orbital Trajectories",
        "domain": "AEROSPACE",
        "bloom_level": 4,
        "description": "Tsiolkovsky rocket equation, specific impulse, Hohmann transfer orbits, and ion thruster physics.",
        "resources": ["res-space-01"]
    },
    {
        "id": "sk-satellite-remote-sensing",
        "slug": "satellite-remote-sensing-gis",
        "title": "Satellite Remote Sensing & Geospatial Analytics",
        "domain": "SPACE_TECH",
        "bloom_level": 4,
        "description": "Multispectral satellite image processing, NDVI vegetation indices, SAR interferometry, and GeoTIFF raster pipelines.",
        "resources": ["res-space-02"]
    },

    # Robotics & Hardware
    {
        "id": "sk-microcontrollers-c",
        "slug": "embedded-c-firmware",
        "title": "Embedded C Firmware & Microcontrollers",
        "domain": "ROBOTICS",
        "bloom_level": 3,
        "description": "C pointer registers, hardware interrupts, timers, I2C/SPI sensor reading on STM32/ESP32.",
        "resources": ["res-rob-01"]
    },
    {
        "id": "sk-ros2-control",
        "slug": "ros2-robotics-middleware",
        "title": "ROS 2 Middleware & Robot Simulation",
        "domain": "ROBOTICS",
        "bloom_level": 4,
        "description": "Pub/sub communication, transforms (tf2), URDF modeling, Gazebo kinematics.",
        "resources": ["res-rob-02"]
    },
    {
        "id": "sk-control-systems",
        "slug": "feedback-control-pid",
        "title": "Feedback Control Theory & PID Tuning",
        "domain": "ROBOTICS",
        "bloom_level": 4,
        "description": "Transfer functions, Laplace transforms, closed-loop stability, and state observers.",
        "resources": ["res-rob-03"]
    },
    {
        "id": "sk-semiconductor-vlsi",
        "slug": "vlsi-chip-design-verilog",
        "title": "VLSI Circuit Design & Hardware Description (Verilog/VHDL)",
        "domain": "SEMICONDUCTORS",
        "bloom_level": 4,
        "description": "RTL digital synthesis, static timing analysis, clock domain crossing, and RISC-V processor architecture.",
        "resources": ["res-semi-01"]
    },
    {
        "id": "sk-humanoid-locomotion",
        "slug": "humanoid-bipedal-reinforcement",
        "title": "Humanoid Dynamics & Reinforcement Locomotion",
        "domain": "ROBOTICS",
        "bloom_level": 5,
        "description": "Zero Moment Point (ZMP) stability, MPC centroidal dynamics, and sim-to-real transfer in Isaac Gym.",
        "resources": ["res-human-01"]
    },

    # Biotech, Medicine & Healthcare
    {
        "id": "sk-molecular-genetics",
        "slug": "molecular-biology-genetics",
        "title": "Molecular Biology & Genetic Engineering",
        "domain": "BIOTECHNOLOGY",
        "bloom_level": 3,
        "description": "Central dogma, DNA replication, PCR, gel electrophoresis, and CRISPR-Cas9.",
        "resources": ["res-bio-01"]
    },
    {
        "id": "sk-bioinformatics-python",
        "slug": "computational-genomics",
        "title": "Computational Genomics & Sequence Alignment",
        "domain": "BIOTECHNOLOGY",
        "bloom_level": 4,
        "description": "FASTA parsing, BLAST heuristic search, dynamic programming alignment, Biopython.",
        "resources": ["res-bio-02"]
    },
    {
        "id": "sk-structural-bio",
        "slug": "protein-structure-alphafold",
        "title": "Structural Biology & AlphaFold Prediction",
        "domain": "BIOTECHNOLOGY",
        "bloom_level": 5,
        "description": "PDB coordinate files, Ramachandran geometry, AI protein folding prediction, molecular docking.",
        "resources": ["res-bio-03"]
    },
    {
        "id": "sk-med-imaging-dl",
        "slug": "medical-imaging-segmentation",
        "title": "3D Medical Imaging & Diagnostic AI",
        "domain": "HEALTHCARE",
        "bloom_level": 5,
        "description": "DICOM parsing, 3D U-Net voxel segmentation, heatmaps for clinical radiology, and FDA SaMD safety bounds.",
        "resources": ["res-med-01"]
    },
    {
        "id": "sk-neurotech-bci",
        "slug": "neural-signal-decoding-bci",
        "title": "Neural Interface Decoding & Brain-Computer Systems",
        "domain": "HEALTHCARE",
        "bloom_level": 5,
        "description": "EEG Fourier bandpass filtering, ERP extraction, motor cortex decoding for bionic prosthetics.",
        "resources": ["res-neuro-01"]
    },

    # Cybersecurity & Quantum Computing
    {
        "id": "sk-cyber-security-ops",
        "slug": "cybersecurity-zero-trust",
        "title": "Offensive Security, Cryptography & Zero-Trust",
        "domain": "CYBERSECURITY",
        "bloom_level": 4,
        "description": "Penetration testing, public-key cryptography (RSA/ECC), network packet inspection, and threat hunting.",
        "resources": ["res-sec-01"]
    },
    {
        "id": "sk-quantum-computing",
        "slug": "quantum-algorithms-qiskit",
        "title": "Quantum Circuit Compilation & Qiskit Algorithms",
        "domain": "QUANTUM",
        "bloom_level": 5,
        "description": "Quantum state vectors, unitary gate synthesis, entanglement circuits, and variational quantum eigensolvers.",
        "resources": ["res-quant-01"]
    },

    # CleanTech & Energy
    {
        "id": "sk-renewable-energy",
        "slug": "solar-wind-grid-physics",
        "title": "Renewable Energy & Grid Dynamics",
        "domain": "CLEANTECH",
        "bloom_level": 3,
        "description": "PV efficiency curves, inverter synchrony, wind energy capture, and power systems.",
        "resources": ["res-env-01"]
    },
    {
        "id": "sk-battery-tech",
        "slug": "battery-chemistry-bms",
        "title": "Battery Chemistries & BMS Architecture",
        "domain": "CLEANTECH",
        "bloom_level": 4,
        "description": "Lithium ion intercalation, thermal runaway mitigation, state-of-charge algorithms.",
        "resources": ["res-env-02"]
    },

    # Finance, Business & Law
    {
        "id": "sk-quant-finance-econ",
        "slug": "quantitative-finance-alpha",
        "title": "Quantitative Finance & Algorithmic Trading",
        "domain": "FINANCE",
        "bloom_level": 4,
        "description": "Stochastic differential equations, Ito's lemma, order book dynamics, alpha signals, and backtesting engines.",
        "resources": ["res-fin-01"]
    },
    {
        "id": "sk-behavioral-economics",
        "slug": "behavioral-economics-nudges",
        "title": "Behavioral Economics & Choice Architecture",
        "domain": "ECONOMICS",
        "bloom_level": 3,
        "description": "Prospect theory, heuristic biases, nudge mechanics, microeconomic incentive models, and consumer psychology.",
        "resources": ["res-econ-01"]
    },
    {
        "id": "sk-legal-tech-nlp",
        "slug": "computational-law-smart-contracts",
        "title": "Computational Law, AI Governance & Smart Contracts",
        "domain": "LAW_AND_POLICY",
        "bloom_level": 4,
        "description": "Formal contract specifications, legal NLP extraction, regulatory AI audits, and IP protection frameworks.",
        "resources": ["res-law-01"]
    },
    {
        "id": "sk-corporate-strategy",
        "slug": "corporate-strategy-consulting",
        "title": "Corporate Strategy, Unit Economics & Business Valuation",
        "domain": "BUSINESS",
        "bloom_level": 3,
        "description": "Discounted cash flow (DCF) modeling, market sizing, competitive moat analysis, and growth strategies.",
        "resources": ["res-strat-01"]
    },

    # Design, Gaming & Creative Tech
    {
        "id": "sk-ui-ux-design",
        "slug": "design-systems-figma",
        "title": "Figma Design Systems & Interaction Design",
        "domain": "DESIGN",
        "bloom_level": 3,
        "description": "Design tokens, color contrast ratios, micro-motion physics, and responsive wireframes.",
        "resources": ["res-des-01"]
    },
    {
        "id": "sk-threejs-shaders",
        "slug": "webgl-threejs-shaders",
        "title": "WebGL, Three.js & GLSL Shaders",
        "domain": "DESIGN",
        "bloom_level": 4,
        "description": "3D matrix transformations, vertex/fragment shader graphics, and procedural animation.",
        "resources": ["res-des-02"]
    },
    {
        "id": "sk-game-unreal-cpp",
        "slug": "unreal-engine-gameplay-cpp",
        "title": "Game Engine Architecture & Real-Time Graphics (C++)",
        "domain": "GAMING",
        "bloom_level": 4,
        "description": "Spatial indexing, physics simulation engines, collision meshes, shader pipelines, and real-time multiplayer networking.",
        "resources": ["res-game-01"]
    }
]

PROJECTS_EVIDENCE = [
    {
        "id": "proj-fullstack-app",
        "title": "Full-Stack Task & Workflow App",
        "description": "Production Next.js 15 + FastAPI app with JWT authentication, PostgreSQL database, and automated CI/CD deployment.",
        "difficulty": "INTERMEDIATE",
        "tech_stack": ["Next.js", "FastAPI", "PostgreSQL", "Docker", "Tailwind CSS"],
        "repo_url": "https://github.com/example/workflow-app",
        "live_demo_url": "https://workflow-demo.app",
        "is_completed": True,
        "proves_skill_ids": ["sk-html-css", "sk-js-foundations", "sk-react-next", "sk-backend-fastapi", "sk-sql-databases", "sk-git-devops", "sk-dsa-advanced"]
    },
    {
        "id": "proj-nbody-orbit-sim",
        "title": "Gravitational N-Body Solar System Simulator",
        "description": "Implemented Runge-Kutta 4th-order numerical integration in Python to simulate planetary orbits, Lagrange points, and asteroid trajectory deflections.",
        "difficulty": "ADVANCED",
        "tech_stack": ["Python", "NumPy", "Matplotlib", "SciPy"],
        "repo_url": "https://github.com/example/nbody-astrophysics-sim",
        "live_demo_url": None,
        "is_completed": False,
        "proves_skill_ids": ["sk-astrophysics-sim", "sk-quantum-relativity", "sk-calculus-multivar", "sk-linear-algebra", "sk-cbse-phys-11"]
    },
    {
        "id": "proj-transformer-scratch",
        "title": "Transformer LLM From Scratch",
        "description": "Built a character-level Generative Pretrained Transformer in PyTorch with custom multi-head self-attention and positional embeddings.",
        "difficulty": "ADVANCED",
        "tech_stack": ["Python", "PyTorch", "NumPy", "CUDA"],
        "repo_url": "https://github.com/example/mini-gpt-scratch",
        "live_demo_url": None,
        "is_completed": False,
        "proves_skill_ids": ["sk-linear-algebra", "sk-calculus-multivar", "sk-machine-learning", "sk-deep-learning"]
    },
    {
        "id": "proj-autonomous-rover",
        "title": "Autonomous Obstacle Avoidance Rover",
        "description": "Constructed a 4-wheel rover with STM32 microcontroller and LiDAR using ROS 2 Nav2 for autonomous indoor mapping and SLAM.",
        "difficulty": "ADVANCED",
        "tech_stack": ["C++", "ROS 2", "STM32", "LiDAR", "Gazebo"],
        "repo_url": "https://github.com/example/lidar-rover-ros2",
        "live_demo_url": None,
        "is_completed": False,
        "proves_skill_ids": ["sk-microcontrollers-c", "sk-ros2-control", "sk-control-systems", "sk-cbse-phys-11"]
    },
    {
        "id": "proj-genomic-aligner",
        "title": "Variant Genome Sequence Aligner",
        "description": "Implemented Smith-Waterman local alignment in Python to track spike protein mutations across viral genome variants.",
        "difficulty": "INTERMEDIATE",
        "tech_stack": ["Python", "Biopython", "Matplotlib", "FastAPI"],
        "repo_url": "https://github.com/example/variant-aligner",
        "live_demo_url": None,
        "is_completed": False,
        "proves_skill_ids": ["sk-molecular-genetics", "sk-bioinformatics-python", "sk-cs50x"]
    },
    {
        "id": "proj-3d-bento-portfolio",
        "title": "Interactive 3D Bento Portfolio",
        "description": "High-craft personal portfolio with interactive WebGL Three.js cosmic canvas, dark mode tokens, and buttery 60fps micro-animations.",
        "difficulty": "INTERMEDIATE",
        "tech_stack": ["React", "Three.js", "GLSL", "Tailwind CSS", "Framer Motion"],
        "repo_url": "https://github.com/example/3d-portfolio",
        "live_demo_url": "https://bento-cosmic.demo",
        "is_completed": False,
        "proves_skill_ids": ["sk-html-css", "sk-ui-ux-design", "sk-threejs-shaders", "sk-react-next"]
    },
    {
        "id": "proj-battery-telemetry",
        "title": "EV Battery Pack Thermal Predictor",
        "description": "Trained an XGBoost regression model on CAN bus telemetry data to forecast battery state-of-health and thermal runaway risk.",
        "difficulty": "INTERMEDIATE",
        "tech_stack": ["Python", "Pandas", "Scikit-Learn", "Streamlit"],
        "repo_url": "https://github.com/example/ev-battery-ml",
        "live_demo_url": None,
        "is_completed": False,
        "proves_skill_ids": ["sk-battery-tech", "sk-machine-learning", "sk-prob-stats", "sk-renewable-energy"]
    },
    {
        "id": "proj-quant-backtester",
        "title": "Algorithmic Stat-Arb Backtesting Engine",
        "description": "Engineered a high-frequency pairs trading statistical arbitrage engine with historical order book replay and slippage simulation.",
        "difficulty": "ADVANCED",
        "tech_stack": ["Python", "NumPy", "Pandas", "QuantConnect", "FastAPI"],
        "repo_url": "https://github.com/example/stat-arb-engine",
        "live_demo_url": None,
        "is_completed": False,
        "proves_skill_ids": ["sk-quant-finance-econ", "sk-prob-stats", "sk-linear-algebra", "sk-cs50x"]
    }
]

# 45+ Rich Industry Careers spanning All Streams & Sectors
CAREER_ROLES = [
    # --- 1. Space & Advanced Physics ---
    {
        "id": "role-astrophysicist",
        "slug": "computational-astrophysicist",
        "title": "Computational Astrophysicist & Space Data Scientist",
        "domain_category": "Space & Astrophysics",
        "emerging_score": 9.8,
        "ai_resilience_score": 9.8,
        "projected_10yr_growth_pct": 28.0,
        "salary_entry_usd": 96000,
        "salary_mid_usd": 158000,
        "salary_senior_usd": 235000,
        "day_in_the_life_desc": "Analyzes deep-space telescope spectroscopy from JWST, runs parallelized cosmological N-body simulations, and decodes gravitational wave signals from binary black hole mergers.",
        "required_streams": ["Science-PCM", "Science-PCMB"],
        "required_high_school_subjects": ["Mathematics", "Physics", "Computer Science"],
        "degree_options": ["B.S. in Astrophysics & Planetary Science", "B.Tech in Engineering Physics", "B.S. in Physics & Computational Mathematics"],
        "key_competency_ids": ["sk-cbse-math-10", "sk-cbse-phys-11", "sk-linear-algebra", "sk-calculus-multivar", "sk-prob-stats", "sk-astrophysics-sim", "sk-quantum-relativity"],
        "key_project_ids": ["proj-nbody-orbit-sim"],
        "pivot_options": [
            {"role_id": "role-ai-engineer", "title": "Scientific AI & ML Research Scientist", "domain": "Artificial Intelligence", "overlap_pct": 84, "pivot_time_months": 2, "ai_resilience_score": 9.2},
            {"role_id": "role-quantum-computing", "title": "Quantum Algorithms Researcher", "domain": "Quantum Information", "overlap_pct": 88, "pivot_time_months": 2, "ai_resilience_score": 9.7},
            {"role_id": "role-aerospace-avionics", "title": "Aerospace Avionics & Satellite Systems Engineer", "domain": "Aerospace & Defense", "overlap_pct": 82, "pivot_time_months": 3, "ai_resilience_score": 9.6}
        ]
    },
    {
        "id": "role-aerospace-avionics",
        "slug": "aerospace-avionics-architect",
        "title": "Aerospace Avionics & Flight Software Engineer",
        "domain_category": "Space & Astrophysics",
        "emerging_score": 9.6,
        "ai_resilience_score": 9.6,
        "projected_10yr_growth_pct": 27.0,
        "salary_entry_usd": 105000,
        "salary_mid_usd": 160000,
        "salary_senior_usd": 230000,
        "day_in_the_life_desc": "Designs fault-tolerant flight computers, attitude control systems, and satellite communications for launch vehicles and orbiters.",
        "required_streams": ["Science-PCM"],
        "required_high_school_subjects": ["Physics", "Mathematics", "Computer Science"],
        "degree_options": ["B.Tech in Aerospace / Avionics Engineering", "B.S. in Electrical & Computer Engineering"],
        "key_competency_ids": ["sk-cbse-phys-11", "sk-microcontrollers-c", "sk-control-systems", "sk-space-propulsion", "sk-cs50x"],
        "key_project_ids": [],
        "pivot_options": [
            {"role_id": "role-robotics-ai", "title": "Autonomous Robotics Systems Architect", "domain": "Robotics & Automation", "overlap_pct": 82, "pivot_time_months": 3, "ai_resilience_score": 9.6},
            {"role_id": "role-space-propulsion", "title": "Deep-Space Propulsion Systems Engineer", "domain": "Space & Astrophysics", "overlap_pct": 88, "pivot_time_months": 2, "ai_resilience_score": 9.8}
        ]
    },
    {
        "id": "role-space-propulsion",
        "slug": "spacecraft-propulsion-engineer",
        "title": "Deep-Space Propulsion Systems Engineer",
        "domain_category": "Space & Astrophysics",
        "emerging_score": 9.8,
        "ai_resilience_score": 9.8,
        "projected_10yr_growth_pct": 35.0,
        "salary_entry_usd": 110000,
        "salary_mid_usd": 172000,
        "salary_senior_usd": 255000,
        "day_in_the_life_desc": "Develops Hall-effect ion thrusters, cryogenic methalox rocket engines, and orbital trajectory burns for interplanetary exploration.",
        "required_streams": ["Science-PCM"],
        "required_high_school_subjects": ["Physics", "Mathematics", "Chemistry"],
        "degree_options": ["B.Tech / B.S. in Propulsion Systems", "B.S. in Mechanical & Aerospace Engineering"],
        "key_competency_ids": ["sk-cbse-phys-11", "sk-calculus-multivar", "sk-space-propulsion", "sk-control-systems"],
        "key_project_ids": ["proj-nbody-orbit-sim"],
        "pivot_options": [
            {"role_id": "role-astrophysicist", "title": "Computational Astrophysicist", "domain": "Space & Astrophysics", "overlap_pct": 85, "pivot_time_months": 2, "ai_resilience_score": 9.8},
            {"role_id": "role-fusion-plasma", "title": "Nuclear Fusion Plasma Diagnostics Engineer", "domain": "CleanTech & Energy", "overlap_pct": 80, "pivot_time_months": 3, "ai_resilience_score": 9.9}
        ]
    },
    {
        "id": "role-geospatial-ai",
        "slug": "satellite-geospatial-ai-analyst",
        "title": "Satellite Remote Sensing & Geospatial AI Analyst",
        "domain_category": "Space & Astrophysics",
        "emerging_score": 9.3,
        "ai_resilience_score": 9.2,
        "projected_10yr_growth_pct": 28.0,
        "salary_entry_usd": 90000,
        "salary_mid_usd": 142000,
        "salary_senior_usd": 202000,
        "day_in_the_life_desc": "Processes SAR and optical satellite imagery to track deforestation, crop yields, and global infrastructure with computer vision.",
        "required_streams": ["Science-PCM", "Science-CS"],
        "required_high_school_subjects": ["Mathematics", "Computer Science", "Physics"],
        "degree_options": ["B.S. in Geospatial Science & Remote Sensing", "B.Tech in Data Science & Geography"],
        "key_competency_ids": ["sk-cbse-math-10", "sk-linear-algebra", "sk-machine-learning", "sk-satellite-remote-sensing", "sk-pytorch-nlp"],
        "key_project_ids": [],
        "pivot_options": [
            {"role_id": "role-data-scientist", "title": "Quantitative Data Scientist", "domain": "Data & AI", "overlap_pct": 88, "pivot_time_months": 2, "ai_resilience_score": 8.6},
            {"role_id": "role-carbon-accounting", "title": "Climate Data & Carbon Accounting Auditor", "domain": "Sustainability & Climate", "overlap_pct": 84, "pivot_time_months": 2, "ai_resilience_score": 9.0}
        ]
    },

    # --- 2. Artificial Intelligence, Data & Machine Learning ---
    {
        "id": "role-ai-engineer",
        "slug": "ai-ml-engineer",
        "title": "AI & Deep Learning Engineer",
        "domain_category": "Artificial Intelligence & Data",
        "emerging_score": 9.8,
        "ai_resilience_score": 9.2,
        "projected_10yr_growth_pct": 38.0,
        "salary_entry_usd": 110000,
        "salary_mid_usd": 165000,
        "salary_senior_usd": 240000,
        "day_in_the_life_desc": "Designs transformer model architectures, fine-tunes open-source LLMs, constructs vector database retrieval pipelines, and scales GPU inference clusters.",
        "required_streams": ["Science-PCM", "Commerce-with-Math"],
        "required_high_school_subjects": ["Mathematics", "Computer Science", "Physics"],
        "degree_options": ["B.Tech in Artificial Intelligence & Data Science", "B.S. in Computer Science & Applied Math", "B.S. in Statistics"],
        "key_competency_ids": ["sk-cbse-math-10", "sk-linear-algebra", "sk-calculus-multivar", "sk-prob-stats", "sk-cs50x", "sk-machine-learning", "sk-deep-learning", "sk-pytorch-nlp"],
        "key_project_ids": ["proj-transformer-scratch"],
        "pivot_options": [
            {"role_id": "role-fullstack-dev", "title": "Full-stack Software Engineer", "domain": "Software & Web Systems", "overlap_pct": 75, "pivot_time_months": 2, "ai_resilience_score": 8.4},
            {"role_id": "role-data-scientist", "title": "Quantitative Data Scientist", "domain": "Data & AI", "overlap_pct": 88, "pivot_time_months": 2, "ai_resilience_score": 8.6},
            {"role_id": "role-robotics-ai", "title": "Autonomous Robotics Perception Engineer", "domain": "Robotics & Hardware", "overlap_pct": 80, "pivot_time_months": 4, "ai_resilience_score": 9.5}
        ]
    },
    {
        "id": "role-data-scientist",
        "slug": "quantitative-data-scientist",
        "title": "Quantitative Data Scientist & Bayesian Analyst",
        "domain_category": "Artificial Intelligence & Data",
        "emerging_score": 9.0,
        "ai_resilience_score": 8.6,
        "projected_10yr_growth_pct": 23.5,
        "salary_entry_usd": 90000,
        "salary_mid_usd": 145000,
        "salary_senior_usd": 205000,
        "day_in_the_life_desc": "Extracts predictive insights from multi-terabyte datasets using Bayesian statistics, causal inference, and machine learning pipelines.",
        "required_streams": ["Science-PCM", "Commerce-with-Math", "Humanities-with-Math"],
        "required_high_school_subjects": ["Mathematics", "Economics", "Computer Science"],
        "degree_options": ["B.S. in Data Science & Statistics", "B.S. in Econometrics & Applied Math", "B.Tech in Computer Science"],
        "key_competency_ids": ["sk-cbse-math-10", "sk-linear-algebra", "sk-prob-stats", "sk-machine-learning", "sk-sql-databases", "sk-cs50x"],
        "key_project_ids": ["proj-quant-backtester"],
        "pivot_options": [
            {"role_id": "role-quant-fintech", "title": "Quantitative Finance Strategist", "domain": "Finance & Economics", "overlap_pct": 90, "pivot_time_months": 1, "ai_resilience_score": 8.6},
            {"role_id": "role-ai-engineer", "title": "AI & Deep Learning Engineer", "domain": "Artificial Intelligence", "overlap_pct": 84, "pivot_time_months": 2, "ai_resilience_score": 9.2}
        ]
    },
    {
        "id": "role-computational-linguist",
        "slug": "multilingual-llm-speech-scientist",
        "title": "Multilingual LLM & Speech Scientist",
        "domain_category": "Artificial Intelligence & Data",
        "emerging_score": 9.4,
        "ai_resilience_score": 9.1,
        "projected_10yr_growth_pct": 28.0,
        "salary_entry_usd": 105000,
        "salary_mid_usd": 160000,
        "salary_senior_usd": 230000,
        "day_in_the_life_desc": "Models low-resource dialect speech synthesis, automatic speech recognition (ASR), and semantic cross-lingual translation architectures.",
        "required_streams": ["Science-PCM", "Humanities-with-Math"],
        "required_high_school_subjects": ["Computer Science", "Languages / Linguistics", "Mathematics"],
        "degree_options": ["B.S. in Computational Linguistics", "B.Tech in Computer Science & Language Tech"],
        "key_competency_ids": ["sk-cs50x", "sk-linear-algebra", "sk-deep-learning", "sk-pytorch-nlp"],
        "key_project_ids": ["proj-transformer-scratch"],
        "pivot_options": [
            {"role_id": "role-ai-engineer", "title": "AI & Deep Learning Engineer", "domain": "Artificial Intelligence", "overlap_pct": 86, "pivot_time_months": 2, "ai_resilience_score": 9.2}
        ]
    },
    {
        "id": "role-edtech-ai",
        "slug": "personalized-learning-ai-architect",
        "title": "Adaptive EdTech & Cognitive Tutor Architect",
        "domain_category": "Artificial Intelligence & Data",
        "emerging_score": 9.1,
        "ai_resilience_score": 9.3,
        "projected_10yr_growth_pct": 26.0,
        "salary_entry_usd": 88000,
        "salary_mid_usd": 138000,
        "salary_senior_usd": 195000,
        "day_in_the_life_desc": "Designs knowledge-tracing DAG algorithms, student cognitive load estimators, and generative tutor dialogue systems.",
        "required_streams": ["Science-PCM", "Humanities-with-Psychology", "Commerce-with-Math"],
        "required_high_school_subjects": ["Computer Science", "Psychology", "Mathematics"],
        "degree_options": ["B.S. in Cognitive Science & Learning Tech", "B.Tech in Computer Science"],
        "key_competency_ids": ["sk-cs50x", "sk-backend-fastapi", "sk-dsa-advanced", "sk-machine-learning", "sk-ui-ux-design"],
        "key_project_ids": ["proj-fullstack-app"],
        "pivot_options": [
            {"role_id": "role-fullstack-dev", "title": "Full-stack Software Engineer", "domain": "Software & Web Systems", "overlap_pct": 82, "pivot_time_months": 2, "ai_resilience_score": 8.4}
        ]
    },

    # --- 3. Software, Cloud & Cybersecurity ---
    {
        "id": "role-fullstack-dev",
        "slug": "full-stack-developer",
        "title": "Full-stack Software Engineer",
        "domain_category": "Software & Cloud Systems",
        "emerging_score": 8.9,
        "ai_resilience_score": 8.4,
        "projected_10yr_growth_pct": 26.5,
        "salary_entry_usd": 85000,
        "salary_mid_usd": 135000,
        "salary_senior_usd": 195000,
        "day_in_the_life_desc": "Architects end-to-end web applications, crafts performant client interfaces, designs resilient database schemas, and deploys scalable microservices.",
        "required_streams": ["Science-PCM", "Commerce-with-Math", "Science-CS"],
        "required_high_school_subjects": ["Mathematics", "Computer Science", "English"],
        "degree_options": ["B.Tech / B.S. in Computer Science", "B.S. in Software Engineering", "BCA / MCA"],
        "key_competency_ids": ["sk-cbse-math-10", "sk-html-css", "sk-js-foundations", "sk-cs50x", "sk-react-next", "sk-backend-fastapi", "sk-sql-databases", "sk-git-devops", "sk-dsa-advanced"],
        "key_project_ids": ["proj-fullstack-app"],
        "pivot_options": [
            {"role_id": "role-ai-engineer", "title": "AI Application Engineer", "domain": "Artificial Intelligence", "overlap_pct": 78, "pivot_time_months": 3, "ai_resilience_score": 9.1},
            {"role_id": "role-cloud-devops", "title": "Cloud Platform & DevOps Architect", "domain": "Cloud Infrastructure", "overlap_pct": 82, "pivot_time_months": 2, "ai_resilience_score": 8.8},
            {"role_id": "role-ui-engineer", "title": "Creative Technologist & UI Engineer", "domain": "Design Engineering", "overlap_pct": 85, "pivot_time_months": 2, "ai_resilience_score": 8.5}
        ]
    },
    {
        "id": "role-cloud-devops",
        "slug": "cloud-platform-architect",
        "title": "Cloud Platform & DevOps Architect",
        "domain_category": "Software & Cloud Systems",
        "emerging_score": 9.1,
        "ai_resilience_score": 8.8,
        "projected_10yr_growth_pct": 25.0,
        "salary_entry_usd": 95000,
        "salary_mid_usd": 150000,
        "salary_senior_usd": 210000,
        "day_in_the_life_desc": "Automates Kubernetes clusters, Terraform infrastructure-as-code, and resilient multi-region cloud deployments with high availability.",
        "required_streams": ["Science-PCM", "Science-CS"],
        "required_high_school_subjects": ["Computer Science", "Mathematics", "Physics"],
        "degree_options": ["B.Tech in Cloud Computing & Systems", "B.S. in Computer Science"],
        "key_competency_ids": ["sk-cs50x", "sk-git-devops", "sk-cloud-k8s-terraform", "sk-backend-fastapi", "sk-sql-databases"],
        "key_project_ids": ["proj-fullstack-app"],
        "pivot_options": [
            {"role_id": "role-cybersecurity", "title": "Cybersecurity & Zero-Trust Architect", "domain": "Cybersecurity", "overlap_pct": 86, "pivot_time_months": 2, "ai_resilience_score": 9.5},
            {"role_id": "role-fullstack-dev", "title": "Full-stack Software Engineer", "domain": "Software & Web Systems", "overlap_pct": 82, "pivot_time_months": 2, "ai_resilience_score": 8.4}
        ]
    },
    {
        "id": "role-cybersecurity",
        "slug": "cloud-security-architect",
        "title": "Cybersecurity & Zero-Trust Architect",
        "domain_category": "Software & Cloud Systems",
        "emerging_score": 9.7,
        "ai_resilience_score": 9.5,
        "projected_10yr_growth_pct": 32.5,
        "salary_entry_usd": 95000,
        "salary_mid_usd": 155000,
        "salary_senior_usd": 225000,
        "day_in_the_life_desc": "Audits distributed cloud architectures for cryptographic vulnerabilities, builds automated penetration testing defenses, and enforces zero-trust identity policies.",
        "required_streams": ["Science-PCM", "Science-CS"],
        "required_high_school_subjects": ["Computer Science", "Mathematics", "Physics"],
        "degree_options": ["B.Tech in Cybersecurity / Information Assurance", "B.S. in Computer Science"],
        "key_competency_ids": ["sk-cbse-math-10", "sk-cs50x", "sk-git-devops", "sk-backend-fastapi", "sk-sql-databases", "sk-dsa-advanced", "sk-cyber-security-ops"],
        "key_project_ids": [],
        "pivot_options": [
            {"role_id": "role-cloud-devops", "title": "Cloud Platform & DevOps Architect", "domain": "Cloud Infrastructure", "overlap_pct": 88, "pivot_time_months": 2, "ai_resilience_score": 8.8},
            {"role_id": "role-fullstack-dev", "title": "Full-stack Software Engineer", "domain": "Software & Web Systems", "overlap_pct": 80, "pivot_time_months": 2, "ai_resilience_score": 8.4}
        ]
    },
    {
        "id": "role-fintech-blockchain",
        "slug": "decentralized-finance-architect",
        "title": "DeFi & Smart Contract Security Engineer",
        "domain_category": "Software & Cloud Systems",
        "emerging_score": 8.9,
        "ai_resilience_score": 8.5,
        "projected_10yr_growth_pct": 21.0,
        "salary_entry_usd": 100000,
        "salary_mid_usd": 165000,
        "salary_senior_usd": 240000,
        "day_in_the_life_desc": "Audits EVM smart contract logic, formal verification proofs, and cross-chain liquidity bridges against exploit vectors.",
        "required_streams": ["Science-PCM", "Commerce-with-Math"],
        "required_high_school_subjects": ["Computer Science", "Mathematics", "Economics"],
        "degree_options": ["B.Tech in Computer Science & Cryptography", "B.S. in Applied Math & Computing"],
        "key_competency_ids": ["sk-cs50x", "sk-dsa-advanced", "sk-cyber-security-ops", "sk-backend-fastapi"],
        "key_project_ids": ["proj-fullstack-app"],
        "pivot_options": [
            {"role_id": "role-cybersecurity", "title": "Cybersecurity & Zero-Trust Architect", "domain": "Cybersecurity", "overlap_pct": 85, "pivot_time_months": 2, "ai_resilience_score": 9.5}
        ]
    },

    # --- 4. Robotics, Hardware & Semiconductors ---
    {
        "id": "role-robotics-ai",
        "slug": "autonomous-robotics-engineer",
        "title": "Autonomous Robotics Systems Architect",
        "domain_category": "Robotics & Hardware",
        "emerging_score": 9.5,
        "ai_resilience_score": 9.6,
        "projected_10yr_growth_pct": 31.0,
        "salary_entry_usd": 98000,
        "salary_mid_usd": 150000,
        "salary_senior_usd": 215000,
        "day_in_the_life_desc": "Develops real-time motion planning algorithms, interfaces sensors with low-latency microcontrollers, and deploys autonomous mobile robots.",
        "required_streams": ["Science-PCM"],
        "required_high_school_subjects": ["Physics", "Mathematics", "Computer Science"],
        "degree_options": ["B.Tech in Robotics & Mechatronics", "B.S. in Mechanical & Electrical Engineering", "B.S. in Computer Science (Robotics Track)"],
        "key_competency_ids": ["sk-cbse-math-10", "sk-cbse-phys-11", "sk-linear-algebra", "sk-microcontrollers-c", "sk-ros2-control", "sk-control-systems", "sk-dsa-advanced"],
        "key_project_ids": ["proj-autonomous-rover"],
        "pivot_options": [
            {"role_id": "role-embedded-engineer", "title": "IoT & Embedded Firmware Engineer", "domain": "Hardware Systems", "overlap_pct": 85, "pivot_time_months": 2, "ai_resilience_score": 9.0},
            {"role_id": "role-ai-engineer", "title": "AI & Deep Learning Engineer", "domain": "Artificial Intelligence", "overlap_pct": 74, "pivot_time_months": 3, "ai_resilience_score": 9.2},
            {"role_id": "role-humanoid-robotics", "title": "Humanoid Locomotion Specialist", "domain": "Robotics & Kinematics", "overlap_pct": 88, "pivot_time_months": 2, "ai_resilience_score": 9.8}
        ]
    },
    {
        "id": "role-humanoid-robotics",
        "slug": "humanoid-locomotion-specialist",
        "title": "Humanoid Bipedal Locomotion Specialist",
        "domain_category": "Robotics & Hardware",
        "emerging_score": 9.9,
        "ai_resilience_score": 9.8,
        "projected_10yr_growth_pct": 50.0,
        "salary_entry_usd": 125000,
        "salary_mid_usd": 190000,
        "salary_senior_usd": 275000,
        "day_in_the_life_desc": "Trains reinforcement learning locomotion policies in Isaac Gym for dynamic bipedal running, balance recovery, and dexterous manipulation.",
        "required_streams": ["Science-PCM"],
        "required_high_school_subjects": ["Physics", "Mathematics", "Computer Science"],
        "degree_options": ["B.Tech in Robotics & Mechatronics", "B.S. in Computer Science & Dynamics"],
        "key_competency_ids": ["sk-cbse-phys-11", "sk-linear-algebra", "sk-control-systems", "sk-ros2-control", "sk-humanoid-locomotion", "sk-deep-learning"],
        "key_project_ids": ["proj-autonomous-rover"],
        "pivot_options": [
            {"role_id": "role-robotics-ai", "title": "Autonomous Robotics Systems Architect", "domain": "Robotics & Automation", "overlap_pct": 88, "pivot_time_months": 2, "ai_resilience_score": 9.6}
        ]
    },
    {
        "id": "role-semiconductor-design",
        "slug": "vlsi-chip-design-engineer",
        "title": "VLSI Chip Architect & RISC-V Designer",
        "domain_category": "Robotics & Hardware",
        "emerging_score": 9.8,
        "ai_resilience_score": 9.5,
        "projected_10yr_growth_pct": 34.0,
        "salary_entry_usd": 115000,
        "salary_mid_usd": 178000,
        "salary_senior_usd": 260000,
        "day_in_the_life_desc": "Synthesizes 2nm FinFET silicon layouts, custom NPU AI accelerators, and open-source RISC-V processor cores.",
        "required_streams": ["Science-PCM"],
        "required_high_school_subjects": ["Physics", "Mathematics", "Computer Science"],
        "degree_options": ["B.Tech in VLSI & Microelectronics", "B.S. in Electrical & Computer Engineering"],
        "key_competency_ids": ["sk-cbse-phys-11", "sk-microcontrollers-c", "sk-semiconductor-vlsi", "sk-cs50x"],
        "key_project_ids": [],
        "pivot_options": [
            {"role_id": "role-embedded-engineer", "title": "IoT & Embedded Firmware Engineer", "domain": "Hardware Systems", "overlap_pct": 82, "pivot_time_months": 2, "ai_resilience_score": 9.0}
        ]
    },
    {
        "id": "role-embedded-engineer",
        "slug": "iot-firmware-engineer",
        "title": "IoT & Embedded Firmware Engineer",
        "domain_category": "Robotics & Hardware",
        "emerging_score": 9.2,
        "ai_resilience_score": 9.0,
        "projected_10yr_growth_pct": 21.0,
        "salary_entry_usd": 88000,
        "salary_mid_usd": 138000,
        "salary_senior_usd": 195000,
        "day_in_the_life_desc": "Writes bare-metal C/C++ firmware for medical sensors, smart automotive controllers, and low-power IoT networks.",
        "required_streams": ["Science-PCM"],
        "required_high_school_subjects": ["Physics", "Computer Science", "Mathematics"],
        "degree_options": ["B.Tech in Embedded Systems / ECE", "B.S. in Computer Engineering"],
        "key_competency_ids": ["sk-cbse-phys-11", "sk-microcontrollers-c", "sk-cs50x", "sk-git-devops"],
        "key_project_ids": ["proj-autonomous-rover"],
        "pivot_options": [
            {"role_id": "role-robotics-ai", "title": "Autonomous Robotics Systems Architect", "domain": "Robotics & Automation", "overlap_pct": 85, "pivot_time_months": 2, "ai_resilience_score": 9.6}
        ]
    },
    {
        "id": "role-quantum-computing",
        "slug": "quantum-algorithms-researcher",
        "title": "Quantum Computing Algorithms Researcher",
        "domain_category": "Robotics & Hardware",
        "emerging_score": 9.9,
        "ai_resilience_score": 9.7,
        "projected_10yr_growth_pct": 42.0,
        "salary_entry_usd": 120000,
        "salary_mid_usd": 185000,
        "salary_senior_usd": 270000,
        "day_in_the_life_desc": "Formulates quantum error correction codes and runs hybrid VQE algorithms on superconducting qubits and ion traps.",
        "required_streams": ["Science-PCM"],
        "required_high_school_subjects": ["Mathematics", "Physics", "Computer Science"],
        "degree_options": ["B.S. in Quantum Information & Physics", "B.Tech in Engineering Physics"],
        "key_competency_ids": ["sk-cbse-math-10", "sk-linear-algebra", "sk-quantum-relativity", "sk-quantum-computing", "sk-dsa-advanced"],
        "key_project_ids": [],
        "pivot_options": [
            {"role_id": "role-astrophysicist", "title": "Computational Astrophysicist", "domain": "Space & Astrophysics", "overlap_pct": 88, "pivot_time_months": 2, "ai_resilience_score": 9.8}
        ]
    },

    # --- 5. Biotechnology, Healthcare & Medicine ---
    {
        "id": "role-computational-biologist",
        "slug": "computational-biologist",
        "title": "Computational Biologist & Genomics Scientist",
        "domain_category": "Biotechnology & Healthcare",
        "emerging_score": 9.4,
        "ai_resilience_score": 9.3,
        "projected_10yr_growth_pct": 28.5,
        "salary_entry_usd": 92000,
        "salary_mid_usd": 145000,
        "salary_senior_usd": 210000,
        "day_in_the_life_desc": "Applies deep learning models like AlphaFold to predict protein folding, decodes single-cell RNA sequences, and discovers novel therapeutic drug molecules.",
        "required_streams": ["Science-PCB", "Science-PCMB"],
        "required_high_school_subjects": ["Biology", "Chemistry", "Mathematics"],
        "degree_options": ["B.S. in Bioinformatics & Computational Biology", "B.Tech in Biotechnology", "B.S. in Molecular Biology & Data Science"],
        "key_competency_ids": ["sk-cbse-math-10", "sk-molecular-genetics", "sk-cs50x", "sk-bioinformatics-python", "sk-prob-stats", "sk-machine-learning", "sk-structural-bio"],
        "key_project_ids": ["proj-genomic-aligner"],
        "pivot_options": [
            {"role_id": "role-bio-pharma", "title": "Precision Medicine Drug Discovery Scientist", "domain": "Biotechnology", "overlap_pct": 84, "pivot_time_months": 3, "ai_resilience_score": 9.5},
            {"role_id": "role-ai-engineer", "title": "AI & Deep Learning Engineer", "domain": "Artificial Intelligence", "overlap_pct": 72, "pivot_time_months": 4, "ai_resilience_score": 9.2},
            {"role_id": "role-data-scientist", "title": "Biomedical Data Scientist", "domain": "Data & AI", "overlap_pct": 86, "pivot_time_months": 2, "ai_resilience_score": 8.8}
        ]
    },
    {
        "id": "role-bio-pharma",
        "slug": "precision-drug-discovery",
        "title": "Precision Medicine & Target Drug Designer",
        "domain_category": "Biotechnology & Healthcare",
        "emerging_score": 9.5,
        "ai_resilience_score": 9.5,
        "projected_10yr_growth_pct": 30.0,
        "salary_entry_usd": 98000,
        "salary_mid_usd": 155000,
        "salary_senior_usd": 220000,
        "day_in_the_life_desc": "Identifies oncological drug targets using high-throughput sequencing and targeted small-molecule docking simulation tools.",
        "required_streams": ["Science-PCB", "Science-PCMB"],
        "required_high_school_subjects": ["Chemistry", "Biology", "Mathematics"],
        "degree_options": ["B.Pharm / Pharm.D", "B.S. in Biochemistry & Pharmacology", "B.Tech in Biotechnology"],
        "key_competency_ids": ["sk-molecular-genetics", "sk-structural-bio", "sk-bioinformatics-python", "sk-machine-learning"],
        "key_project_ids": ["proj-genomic-aligner"],
        "pivot_options": [
            {"role_id": "role-computational-biologist", "title": "Computational Biologist", "domain": "Biotechnology", "overlap_pct": 84, "pivot_time_months": 2, "ai_resilience_score": 9.3}
        ]
    },
    {
        "id": "role-medical-imaging-ai",
        "slug": "radiology-ai-pathologist",
        "title": "Biomedical Imaging & Diagnostic AI Specialist",
        "domain_category": "Biotechnology & Healthcare",
        "emerging_score": 9.7,
        "ai_resilience_score": 9.4,
        "projected_10yr_growth_pct": 33.0,
        "salary_entry_usd": 110000,
        "salary_mid_usd": 175000,
        "salary_senior_usd": 250000,
        "day_in_the_life_desc": "Builds 3D CT/MRI segmentation networks with explainable heatmaps for early tumor and vascular abnormality detection.",
        "required_streams": ["Science-PCB", "Science-PCMB", "Science-PCM"],
        "required_high_school_subjects": ["Biology", "Physics", "Mathematics"],
        "degree_options": ["B.S. in Biomedical Engineering", "B.Tech in AI in Healthcare"],
        "key_competency_ids": ["sk-linear-algebra", "sk-deep-learning", "sk-med-imaging-dl", "sk-cs50x"],
        "key_project_ids": ["proj-transformer-scratch"],
        "pivot_options": [
            {"role_id": "role-ai-engineer", "title": "AI & Deep Learning Engineer", "domain": "Artificial Intelligence", "overlap_pct": 84, "pivot_time_months": 2, "ai_resilience_score": 9.2}
        ]
    },
    {
        "id": "role-neurotech-bci",
        "slug": "neural-interface-engineer",
        "title": "Neural Interface & BCI Systems Engineer",
        "domain_category": "Biotechnology & Healthcare",
        "emerging_score": 9.8,
        "ai_resilience_score": 9.8,
        "projected_10yr_growth_pct": 45.0,
        "salary_entry_usd": 115000,
        "salary_mid_usd": 180000,
        "salary_senior_usd": 260000,
        "day_in_the_life_desc": "Decodes electroencephalogram (EEG) spikes to enable thought-driven prosthetics and assistive neural interfaces.",
        "required_streams": ["Science-PCMB", "Science-PCM"],
        "required_high_school_subjects": ["Biology", "Physics", "Mathematics"],
        "degree_options": ["B.S. in Neuroscience & Neural Engineering", "B.Tech in Biomedical Instrumentation"],
        "key_competency_ids": ["sk-cbse-phys-11", "sk-linear-algebra", "sk-microcontrollers-c", "sk-neurotech-bci", "sk-deep-learning"],
        "key_project_ids": [],
        "pivot_options": [
            {"role_id": "role-robotics-ai", "title": "Autonomous Robotics Systems Architect", "domain": "Robotics & Hardware", "overlap_pct": 80, "pivot_time_months": 3, "ai_resilience_score": 9.6}
        ]
    },

    # --- 6. CleanTech, Energy & Climate ---
    {
        "id": "role-ev-systems",
        "slug": "cleantech-energy-engineer",
        "title": "CleanTech & Battery Systems Engineer",
        "domain_category": "CleanTech & Sustainability",
        "emerging_score": 9.6,
        "ai_resilience_score": 9.4,
        "projected_10yr_growth_pct": 34.0,
        "salary_entry_usd": 88000,
        "salary_mid_usd": 140000,
        "salary_senior_usd": 200000,
        "day_in_the_life_desc": "Engineers high-efficiency solar/wind conversion infrastructure, smart grid management software, and next-generation solid-state battery packs for electric vehicles.",
        "required_streams": ["Science-PCM"],
        "required_high_school_subjects": ["Physics", "Chemistry", "Mathematics"],
        "degree_options": ["B.Tech in Energy Engineering", "B.S. in Electrical & Chemical Engineering", "B.S. in Materials Science"],
        "key_competency_ids": ["sk-cbse-phys-11", "sk-renewable-energy", "sk-battery-tech", "sk-machine-learning", "sk-prob-stats", "sk-control-systems"],
        "key_project_ids": ["proj-battery-telemetry"],
        "pivot_options": [
            {"role_id": "role-robotics-ai", "title": "Autonomous Robotics Systems Architect", "domain": "Robotics & Hardware", "overlap_pct": 80, "pivot_time_months": 3, "ai_resilience_score": 9.6},
            {"role_id": "role-data-scientist", "title": "Climate & Energy Data Scientist", "domain": "Data & AI", "overlap_pct": 78, "pivot_time_months": 2, "ai_resilience_score": 8.6}
        ]
    },
    {
        "id": "role-fusion-plasma",
        "slug": "fusion-plasma-diagnostics-engineer",
        "title": "Nuclear Fusion Plasma Diagnostics Engineer",
        "domain_category": "CleanTech & Sustainability",
        "emerging_score": 9.9,
        "ai_resilience_score": 9.9,
        "projected_10yr_growth_pct": 48.0,
        "salary_entry_usd": 125000,
        "salary_mid_usd": 195000,
        "salary_senior_usd": 280000,
        "day_in_the_life_desc": "Applies real-time magnetic confinement feedback control to prevent tokamak plasma disruptions and harness clean fusion energy.",
        "required_streams": ["Science-PCM"],
        "required_high_school_subjects": ["Physics", "Mathematics", "Chemistry"],
        "degree_options": ["B.S. in Nuclear Engineering & Plasma Physics", "B.Tech in Engineering Physics"],
        "key_competency_ids": ["sk-cbse-phys-11", "sk-calculus-multivar", "sk-linear-algebra", "sk-control-systems", "sk-quantum-relativity"],
        "key_project_ids": [],
        "pivot_options": [
            {"role_id": "role-astrophysicist", "title": "Computational Astrophysicist", "domain": "Space & Astrophysics", "overlap_pct": 84, "pivot_time_months": 2, "ai_resilience_score": 9.8}
        ]
    },
    {
        "id": "role-carbon-accounting",
        "slug": "carbon-offset-auditor",
        "title": "Climate Data & Carbon Accounting Auditor",
        "domain_category": "CleanTech & Sustainability",
        "emerging_score": 8.9,
        "ai_resilience_score": 9.0,
        "projected_10yr_growth_pct": 31.0,
        "salary_entry_usd": 78000,
        "salary_mid_usd": 122000,
        "salary_senior_usd": 175000,
        "day_in_the_life_desc": "Tracks Scope 1-3 industrial carbon footprints via satellite remote sensing, supply-chain IoT data, and ESG auditing frameworks.",
        "required_streams": ["Commerce-with-Math", "Science-PCM", "Humanities-with-Economics"],
        "required_high_school_subjects": ["Economics", "Mathematics", "Environmental Science"],
        "degree_options": ["B.S. in Environmental Economics", "B.S. in Climate Policy & Analytics"],
        "key_competency_ids": ["sk-prob-stats", "sk-sql-databases", "sk-satellite-remote-sensing", "sk-corporate-strategy"],
        "key_project_ids": [],
        "pivot_options": [
            {"role_id": "role-data-scientist", "title": "Quantitative Data Scientist", "domain": "Data & AI", "overlap_pct": 80, "pivot_time_months": 2, "ai_resilience_score": 8.6}
        ]
    },

    # --- 7. Finance, Economics & Business Strategy ---
    {
        "id": "role-quant-fintech",
        "slug": "quantitative-fintech-analyst",
        "title": "Quantitative Finance & Algorithmic Strategist",
        "domain_category": "Finance, Economics & Strategy",
        "emerging_score": 9.2,
        "ai_resilience_score": 8.6,
        "projected_10yr_growth_pct": 24.0,
        "salary_entry_usd": 125000,
        "salary_mid_usd": 210000,
        "salary_senior_usd": 350000,
        "day_in_the_life_desc": "Formulates mathematical trading alpha models, analyzes macroeconomic order flow datasets, and builds low-latency algorithmic risk execution engines.",
        "required_streams": ["Science-PCM", "Commerce-with-Math"],
        "required_high_school_subjects": ["Mathematics", "Economics", "Computer Science"],
        "degree_options": ["B.S. in Financial Mathematics / Statistics", "B.Tech in Computer Science & Economics", "B.S. in Quantitative Economics"],
        "key_competency_ids": ["sk-cbse-math-10", "sk-linear-algebra", "sk-calculus-multivar", "sk-prob-stats", "sk-cs50x", "sk-machine-learning", "sk-sql-databases", "sk-dsa-advanced", "sk-quant-finance-econ"],
        "key_project_ids": ["proj-quant-backtester"],
        "pivot_options": [
            {"role_id": "role-ai-engineer", "title": "AI & Deep Learning Engineer", "domain": "Artificial Intelligence", "overlap_pct": 86, "pivot_time_months": 2, "ai_resilience_score": 9.2},
            {"role_id": "role-data-scientist", "title": "Quantitative Data Scientist", "domain": "Data & AI", "overlap_pct": 90, "pivot_time_months": 1, "ai_resilience_score": 8.6},
            {"role_id": "role-fullstack-dev", "title": "Fintech Backend Architect", "domain": "Software & Web Systems", "overlap_pct": 76, "pivot_time_months": 3, "ai_resilience_score": 8.4}
        ]
    },
    {
        "id": "role-behavioral-fintech",
        "slug": "behavioral-product-economist",
        "title": "Behavioral Economics & Fintech Strategist",
        "domain_category": "Finance, Economics & Strategy",
        "emerging_score": 8.8,
        "ai_resilience_score": 8.8,
        "projected_10yr_growth_pct": 20.0,
        "salary_entry_usd": 85000,
        "salary_mid_usd": 134000,
        "salary_senior_usd": 190000,
        "day_in_the_life_desc": "Designs gamified savings nudges, micro-investment consumer apps, and dynamic pricing engines backed by behavioral experiments.",
        "required_streams": ["Commerce-with-Math", "Humanities-with-Economics"],
        "required_high_school_subjects": ["Economics", "Psychology", "Mathematics"],
        "degree_options": ["B.A./B.S. in Behavioral Economics", "B.S. in Cognitive Science & Finance"],
        "key_competency_ids": ["sk-prob-stats", "sk-behavioral-economics", "sk-ui-ux-design", "sk-corporate-strategy"],
        "key_project_ids": [],
        "pivot_options": [
            {"role_id": "role-product-designer", "title": "Principal Product Designer", "domain": "Design & Creative Tech", "overlap_pct": 82, "pivot_time_months": 2, "ai_resilience_score": 8.9}
        ]
    },
    {
        "id": "role-corp-strategy",
        "slug": "corporate-strategy-consultant",
        "title": "Corporate Strategy & Management Consultant",
        "domain_category": "Finance, Economics & Strategy",
        "emerging_score": 8.7,
        "ai_resilience_score": 8.5,
        "projected_10yr_growth_pct": 18.0,
        "salary_entry_usd": 90000,
        "salary_mid_usd": 150000,
        "salary_senior_usd": 220000,
        "day_in_the_life_desc": "Performs M&A due diligence, competitive moat analysis, market expansion modeling, and executive decision frameworks.",
        "required_streams": ["Commerce", "Commerce-with-Math", "Humanities-with-Economics"],
        "required_high_school_subjects": ["Accountancy", "Economics", "Business Studies", "Mathematics"],
        "degree_options": ["B.B.A. / B.Com (Honours)", "B.S. in Management & Economics"],
        "key_competency_ids": ["sk-corporate-strategy", "sk-behavioral-economics", "sk-prob-stats"],
        "key_project_ids": [],
        "pivot_options": [
            {"role_id": "role-behavioral-fintech", "title": "Behavioral Product Economist", "domain": "Finance, Economics & Strategy", "overlap_pct": 80, "pivot_time_months": 2, "ai_resilience_score": 8.8}
        ]
    },

    # --- 8. Law, Policy & Governance ---
    {
        "id": "role-computational-law",
        "slug": "legaltech-nlp-architect",
        "title": "Computational Law & LegalTech NLP Architect",
        "domain_category": "Law, Policy & Governance",
        "emerging_score": 8.9,
        "ai_resilience_score": 8.6,
        "projected_10yr_growth_pct": 24.0,
        "salary_entry_usd": 95000,
        "salary_mid_usd": 150000,
        "salary_senior_usd": 215000,
        "day_in_the_life_desc": "Builds automated regulatory compliance LLMs, legal contract analysis pipelines, and verifiable formal specification legal contracts.",
        "required_streams": ["Humanities-with-Law", "Commerce-with-Math", "Science-CS"],
        "required_high_school_subjects": ["Legal Studies / Political Science", "English", "Computer Science"],
        "degree_options": ["B.A. LL.B (Honours)", "B.S. in Law & Technology", "LL.M in Cyber Law & AI Policy"],
        "key_competency_ids": ["sk-legal-tech-nlp", "sk-pytorch-nlp", "sk-cs50x"],
        "key_project_ids": [],
        "pivot_options": [
            {"role_id": "role-cybersecurity", "title": "Cybersecurity & Zero-Trust Architect", "domain": "Cybersecurity", "overlap_pct": 75, "pivot_time_months": 3, "ai_resilience_score": 9.5}
        ]
    },

    # --- 9. Design, Creative Tech & Gaming ---
    {
        "id": "role-ui-engineer",
        "slug": "design-engineer-creative-tech",
        "title": "Design Engineer & Creative Technologist",
        "domain_category": "Design, Creative Tech & Gaming",
        "emerging_score": 8.7,
        "ai_resilience_score": 8.7,
        "projected_10yr_growth_pct": 22.0,
        "salary_entry_usd": 80000,
        "salary_mid_usd": 130000,
        "salary_senior_usd": 185000,
        "day_in_the_life_desc": "Bridges visual design craft and software engineering. Builds bespoke micro-interactions, WebGL 3D graphics, design systems, and delightful human interfaces.",
        "required_streams": ["Science-PCM", "Commerce-with-Math", "Humanities-with-Design"],
        "required_high_school_subjects": ["Computer Science", "Design / Fine Arts", "Mathematics"],
        "degree_options": ["B.Des in Interaction Design", "B.S. in Human-Computer Interaction (HCI)", "B.Tech in Computer Science"],
        "key_competency_ids": ["sk-html-css", "sk-js-foundations", "sk-ui-ux-design", "sk-react-next", "sk-threejs-shaders", "sk-git-devops"],
        "key_project_ids": ["proj-3d-bento-portfolio"],
        "pivot_options": [
            {"role_id": "role-fullstack-dev", "title": "Full-stack Software Engineer", "domain": "Software & Web Systems", "overlap_pct": 85, "pivot_time_months": 2, "ai_resilience_score": 8.4},
            {"role_id": "role-game-dev", "title": "Interactive 3D & Spatial Game Developer", "domain": "Creative Tech & Gaming", "overlap_pct": 80, "pivot_time_months": 3, "ai_resilience_score": 8.6},
            {"role_id": "role-product-designer", "title": "Principal Product Designer", "domain": "Product & UX", "overlap_pct": 88, "pivot_time_months": 2, "ai_resilience_score": 8.9}
        ]
    },
    {
        "id": "role-game-dev",
        "slug": "interactive-game-engine-dev",
        "title": "Spatial Computing & Unreal Engine Developer",
        "domain_category": "Design, Creative Tech & Gaming",
        "emerging_score": 8.8,
        "ai_resilience_score": 8.6,
        "projected_10yr_growth_pct": 20.0,
        "salary_entry_usd": 82000,
        "salary_mid_usd": 130000,
        "salary_senior_usd": 185000,
        "day_in_the_life_desc": "Builds physics simulation engines, real-time lighting shaders, procedural environment generation, and immersive VR/AR experiences.",
        "required_streams": ["Science-PCM", "Science-CS"],
        "required_high_school_subjects": ["Mathematics", "Physics", "Computer Science"],
        "degree_options": ["B.S. in Game Design & Interactive Media", "B.Tech in Computer Graphics & Game Dev"],
        "key_competency_ids": ["sk-cbse-phys-11", "sk-linear-algebra", "sk-cs50x", "sk-threejs-shaders", "sk-game-unreal-cpp"],
        "key_project_ids": ["proj-3d-bento-portfolio"],
        "pivot_options": [
            {"role_id": "role-ui-engineer", "title": "Design Engineer & Creative Technologist", "domain": "Design & Creative Tech", "overlap_pct": 80, "pivot_time_months": 2, "ai_resilience_score": 8.7}
        ]
    },
    {
        "id": "role-product-designer",
        "slug": "principal-product-designer",
        "title": "Principal Product & Systems Designer",
        "domain_category": "Design, Creative Tech & Gaming",
        "emerging_score": 8.6,
        "ai_resilience_score": 8.9,
        "projected_10yr_growth_pct": 19.0,
        "salary_entry_usd": 85000,
        "salary_mid_usd": 135000,
        "salary_senior_usd": 190000,
        "day_in_the_life_desc": "Directs end-to-end user research, accessibility standards, multi-platform token design systems, and rapid interactive prototyping.",
        "required_streams": ["Humanities-with-Design", "Commerce", "Science-CS"],
        "required_high_school_subjects": ["Design / Fine Arts", "Psychology", "Computer Science"],
        "degree_options": ["B.Des / M.Des in Product Design", "B.S. in HCI"],
        "key_competency_ids": ["sk-ui-ux-design", "sk-html-css", "sk-behavioral-economics"],
        "key_project_ids": ["proj-3d-bento-portfolio"],
        "pivot_options": [
            {"role_id": "role-ui-engineer", "title": "Design Engineer & Creative Technologist", "domain": "Design & Creative Tech", "overlap_pct": 88, "pivot_time_months": 2, "ai_resilience_score": 8.7}
        ]
    },
    {
        "id": "role-mlops-engineer",
        "slug": "mlops-platform-engineer",
        "title": "MLOps & Scalable AI Infrastructure Engineer",
        "domain_category": "Artificial Intelligence & Data",
        "emerging_score": 9.3,
        "ai_resilience_score": 9.1,
        "projected_10yr_growth_pct": 29.5,
        "salary_entry_usd": 92000,
        "salary_mid_usd": 150000,
        "salary_senior_usd": 215000,
        "day_in_the_life_desc": "Architects automated CI/CD machine learning pipelines, manages distributed GPU clusters, monitors model drift, and optimizes tensor serving latency.",
        "required_streams": ["Science-PCM", "Science-CS"],
        "required_high_school_subjects": ["Mathematics", "Computer Science", "Physics"],
        "degree_options": ["B.Tech in Computer Science & AI", "B.S. in Software Systems & Cloud Computing"],
        "key_competency_ids": ["sk-cs50x", "sk-machine-learning", "sk-deep-learning", "sk-cloud-k8s-terraform", "sk-git-devops"],
        "key_project_ids": ["proj-transformer-scratch"],
        "pivot_options": [
            {"role_id": "role-ai-engineer", "title": "AI & Deep Learning Engineer", "domain": "Artificial Intelligence", "overlap_pct": 86, "pivot_time_months": 2, "ai_resilience_score": 9.2},
            {"role_id": "role-cloud-devops", "title": "Cloud Platform & DevOps Architect", "domain": "Cloud Infrastructure", "overlap_pct": 84, "pivot_time_months": 2, "ai_resilience_score": 8.8},
            {"role_id": "role-fullstack-dev", "title": "Full-stack Software Engineer", "domain": "Software & Web Systems", "overlap_pct": 78, "pivot_time_months": 3, "ai_resilience_score": 8.4}
        ]
    },
    {
        "id": "role-computer-vision",
        "slug": "computer-vision-spatial-ai",
        "title": "Computer Vision & Spatial AI Perception Engineer",
        "domain_category": "Artificial Intelligence & Data",
        "emerging_score": 9.4,
        "ai_resilience_score": 9.2,
        "projected_10yr_growth_pct": 27.0,
        "salary_entry_usd": 95000,
        "salary_mid_usd": 155000,
        "salary_senior_usd": 220000,
        "day_in_the_life_desc": "Develops real-time object detection models, 3D point cloud segmentation, multi-view geometry, and neural radiance fields (NeRF) for robotics and spatial computing.",
        "required_streams": ["Science-PCM", "Science-CS"],
        "required_high_school_subjects": ["Mathematics", "Computer Science", "Physics"],
        "degree_options": ["B.Tech / B.S. in Computer Science", "B.S. in Electrical & Computer Engineering"],
        "key_competency_ids": ["sk-linear-algebra", "sk-calculus-multivar", "sk-deep-learning", "sk-dsa-advanced", "sk-med-imaging-dl"],
        "key_project_ids": ["proj-transformer-scratch"],
        "pivot_options": [
            {"role_id": "role-ai-engineer", "title": "AI & Deep Learning Engineer", "domain": "Artificial Intelligence", "overlap_pct": 88, "pivot_time_months": 2, "ai_resilience_score": 9.2},
            {"role_id": "role-robotics-ai", "title": "Autonomous Robotics Systems Architect", "domain": "Robotics & Hardware", "overlap_pct": 82, "pivot_time_months": 2, "ai_resilience_score": 9.4},
            {"role_id": "role-medical-imaging-ai", "title": "Biomedical Imaging & Diagnostic AI Specialist", "domain": "Biotechnology & Healthcare", "overlap_pct": 80, "pivot_time_months": 2, "ai_resilience_score": 9.3}
        ]
    },
    {
        "id": "role-ai-safety",
        "slug": "ai-alignment-safety-researcher",
        "title": "AI Safety, Alignment & Interpretability Researcher",
        "domain_category": "Artificial Intelligence & Data",
        "emerging_score": 9.7,
        "ai_resilience_score": 9.7,
        "projected_10yr_growth_pct": 34.0,
        "salary_entry_usd": 100000,
        "salary_mid_usd": 165000,
        "salary_senior_usd": 245000,
        "day_in_the_life_desc": "Investigates mechanistic interpretability, mitigates deceptive alignment, evaluates red-teaming vulnerabilities, and formulates formal verification for frontier AI systems.",
        "required_streams": ["Science-PCM", "Humanities-with-Law", "Science-CS"],
        "required_high_school_subjects": ["Mathematics", "Computer Science", "Physics"],
        "degree_options": ["B.S. in Mathematics & Computer Science", "B.S. in Cognitive Science & AI"],
        "key_competency_ids": ["sk-linear-algebra", "sk-prob-stats", "sk-deep-learning", "sk-pytorch-nlp", "sk-legal-tech-nlp"],
        "key_project_ids": ["proj-transformer-scratch"],
        "pivot_options": [
            {"role_id": "role-ai-engineer", "title": "AI & Deep Learning Engineer", "domain": "Artificial Intelligence", "overlap_pct": 85, "pivot_time_months": 2, "ai_resilience_score": 9.2},
            {"role_id": "role-computational-law", "title": "Computational Law & LegalTech NLP Architect", "domain": "Law, Policy & Governance", "overlap_pct": 80, "pivot_time_months": 2, "ai_resilience_score": 9.5},
            {"role_id": "role-computational-linguist", "title": "Multilingual LLM & Speech Scientist", "domain": "Artificial Intelligence & Data", "overlap_pct": 78, "pivot_time_months": 3, "ai_resilience_score": 9.1}
        ]
    },
    {
        "id": "role-sre-distributed",
        "slug": "site-reliability-distributed-systems",
        "title": "Site Reliability & Distributed Systems Engineer",
        "domain_category": "Software & Cloud Systems",
        "emerging_score": 8.8,
        "ai_resilience_score": 8.7,
        "projected_10yr_growth_pct": 24.5,
        "salary_entry_usd": 88000,
        "salary_mid_usd": 142000,
        "salary_senior_usd": 205000,
        "day_in_the_life_desc": "Architects fault-tolerant multi-region cloud topology, chaos engineering experiments, automated incident remediation, and high-throughput low-latency telemetry backbones.",
        "required_streams": ["Science-PCM", "Science-CS"],
        "required_high_school_subjects": ["Mathematics", "Computer Science"],
        "degree_options": ["B.Tech in Computer Science", "B.S. in Systems Engineering"],
        "key_competency_ids": ["sk-cs50x", "sk-backend-fastapi", "sk-sql-databases", "sk-cloud-k8s-terraform", "sk-git-devops"],
        "key_project_ids": ["proj-fullstack-app"],
        "pivot_options": [
            {"role_id": "role-cloud-devops", "title": "Cloud Platform & DevOps Architect", "domain": "Cloud Infrastructure", "overlap_pct": 88, "pivot_time_months": 2, "ai_resilience_score": 8.8},
            {"role_id": "role-cybersecurity", "title": "Cybersecurity & Zero-Trust Architect", "domain": "Software & Cloud Systems", "overlap_pct": 82, "pivot_time_months": 2, "ai_resilience_score": 9.0},
            {"role_id": "role-fullstack-dev", "title": "Full-stack Software Engineer", "domain": "Software & Web Systems", "overlap_pct": 85, "pivot_time_months": 2, "ai_resilience_score": 8.4}
        ]
    },
    {
        "id": "role-mobile-architect",
        "slug": "cross-platform-mobile-systems-architect",
        "title": "Cross-Platform Mobile Systems Architect",
        "domain_category": "Software & Cloud Systems",
        "emerging_score": 8.5,
        "ai_resilience_score": 8.2,
        "projected_10yr_growth_pct": 22.0,
        "salary_entry_usd": 82000,
        "salary_mid_usd": 132000,
        "salary_senior_usd": 185000,
        "day_in_the_life_desc": "Engineers zero-latency iOS and Android client architectures, offline-first sync engines, local on-device neural model inference, and cross-platform native abstractions.",
        "required_streams": ["Science-PCM", "Commerce-with-Math", "Science-CS"],
        "required_high_school_subjects": ["Mathematics", "Computer Science"],
        "degree_options": ["B.Tech in Software Engineering", "B.S. in Computer Science", "BCA / MCA"],
        "key_competency_ids": ["sk-js-foundations", "sk-react-next", "sk-mobile-systems", "sk-backend-fastapi", "sk-ui-ux-design"],
        "key_project_ids": ["proj-fullstack-app"],
        "pivot_options": [
            {"role_id": "role-fullstack-dev", "title": "Full-stack Software Engineer", "domain": "Software & Web Systems", "overlap_pct": 88, "pivot_time_months": 2, "ai_resilience_score": 8.4},
            {"role_id": "role-ui-engineer", "title": "Design Engineer & Creative Technologist", "domain": "Design, Creative Tech & Gaming", "overlap_pct": 80, "pivot_time_months": 2, "ai_resilience_score": 8.7},
            {"role_id": "role-cloud-devops", "title": "Cloud Platform & DevOps Architect", "domain": "Cloud Infrastructure", "overlap_pct": 72, "pivot_time_months": 3, "ai_resilience_score": 8.8}
        ]
    },
    {
        "id": "role-autonomous-vehicles",
        "slug": "autonomous-vehicles-systems-engineer",
        "title": "Autonomous Vehicle Systems & Navigation Architect",
        "domain_category": "Robotics & Hardware",
        "emerging_score": 9.5,
        "ai_resilience_score": 9.4,
        "projected_10yr_growth_pct": 28.5,
        "salary_entry_usd": 98000,
        "salary_mid_usd": 158000,
        "salary_senior_usd": 230000,
        "day_in_the_life_desc": "Develops sensor fusion pipelines fusing LiDAR, RADAR, and cameras, trajectory planners, safety-critical RTOS middleware, and kinematic motion models for self-driving vehicles.",
        "required_streams": ["Science-PCM"],
        "required_high_school_subjects": ["Mathematics", "Physics", "Computer Science"],
        "degree_options": ["B.Tech in Mechatronics", "B.S. in Automotive & Robotics Systems", "B.Tech in Electrical Engineering"],
        "key_competency_ids": ["sk-cbse-phys-11", "sk-control-systems", "sk-ros2-control", "sk-microcontrollers-c", "sk-deep-learning"],
        "key_project_ids": ["proj-autonomous-rover"],
        "pivot_options": [
            {"role_id": "role-robotics-ai", "title": "Autonomous Robotics Systems Architect", "domain": "Robotics & Hardware", "overlap_pct": 90, "pivot_time_months": 2, "ai_resilience_score": 9.4},
            {"role_id": "role-aerospace-avionics", "title": "Aerospace Avionics & Flight Software Engineer", "domain": "Space & Astrophysics", "overlap_pct": 82, "pivot_time_months": 2, "ai_resilience_score": 9.6},
            {"role_id": "role-humanoid-robotics", "title": "Humanoid Bipedal Locomotion Specialist", "domain": "Robotics & Hardware", "overlap_pct": 80, "pivot_time_months": 2, "ai_resilience_score": 9.5}
        ]
    },
    {
        "id": "role-synthetic-biology",
        "slug": "synthetic-biology-metabolic-engineer",
        "title": "Synthetic Biology & Metabolic Systems Engineer",
        "domain_category": "Biotechnology & Healthcare",
        "emerging_score": 9.6,
        "ai_resilience_score": 9.5,
        "projected_10yr_growth_pct": 31.0,
        "salary_entry_usd": 90000,
        "salary_mid_usd": 148000,
        "salary_senior_usd": 215000,
        "day_in_the_life_desc": "Programs microbial chassis to synthesize sustainable bio-chemicals, designs synthetic genetic circuits, and scales bioreactor fermentation kinetics through automated lab-on-a-chip.",
        "required_streams": ["Science-PCB", "Science-PCMB"],
        "required_high_school_subjects": ["Biology", "Chemistry", "Mathematics"],
        "degree_options": ["B.Tech in Biotechnology", "B.S. in Chemical & Biomolecular Engineering", "B.S. in Molecular Biology"],
        "key_competency_ids": ["sk-molecular-genetics", "sk-bioinformatics-python", "sk-structural-bio", "sk-prob-stats"],
        "key_project_ids": ["proj-genomic-aligner"],
        "pivot_options": [
            {"role_id": "role-computational-biologist", "title": "Computational Biologist & Genomics Scientist", "domain": "Biotechnology & Healthcare", "overlap_pct": 88, "pivot_time_months": 2, "ai_resilience_score": 9.4},
            {"role_id": "role-bio-pharma", "title": "Precision Medicine & Target Drug Designer", "domain": "Biotechnology & Healthcare", "overlap_pct": 86, "pivot_time_months": 2, "ai_resilience_score": 9.3},
            {"role_id": "role-carbon-accounting", "title": "Climate Data & Carbon Accounting Auditor", "domain": "CleanTech & Sustainability", "overlap_pct": 72, "pivot_time_months": 3, "ai_resilience_score": 9.1}
        ]
    },
    {
        "id": "role-digital-health",
        "slug": "digital-health-clinical-ai-architect",
        "title": "Digital Health Informatics & Clinical AI Architect",
        "domain_category": "Biotechnology & Healthcare",
        "emerging_score": 9.0,
        "ai_resilience_score": 9.1,
        "projected_10yr_growth_pct": 25.0,
        "salary_entry_usd": 86000,
        "salary_mid_usd": 138000,
        "salary_senior_usd": 195000,
        "day_in_the_life_desc": "Builds HIPAA/HL7-compliant medical telemetry pipelines, real-time vital sign anomaly detectors, wearable bio-signal processing algorithms, and EHR-integrated clinical decision support.",
        "required_streams": ["Science-PCMB", "Science-PCB", "Science-CS"],
        "required_high_school_subjects": ["Biology", "Computer Science", "Mathematics"],
        "degree_options": ["B.S. in Biomedical Informatics", "B.Tech in Health Data Science", "B.S. in Biomedical Engineering"],
        "key_competency_ids": ["sk-molecular-genetics", "sk-sql-databases", "sk-med-imaging-dl", "sk-backend-fastapi", "sk-cyber-security-ops"],
        "key_project_ids": ["proj-genomic-aligner"],
        "pivot_options": [
            {"role_id": "role-medical-imaging-ai", "title": "Biomedical Imaging & Diagnostic AI Specialist", "domain": "Biotechnology & Healthcare", "overlap_pct": 84, "pivot_time_months": 2, "ai_resilience_score": 9.3},
            {"role_id": "role-computational-biologist", "title": "Computational Biologist & Genomics Scientist", "domain": "Biotechnology & Healthcare", "overlap_pct": 80, "pivot_time_months": 2, "ai_resilience_score": 9.4},
            {"role_id": "role-fullstack-dev", "title": "Full-stack Software Engineer", "domain": "Software & Web Systems", "overlap_pct": 78, "pivot_time_months": 3, "ai_resilience_score": 8.4}
        ]
    },
    {
        "id": "role-smart-grid",
        "slug": "smart-grid-clean-power-architect",
        "title": "Smart Grid & Clean Power Systems Architect",
        "domain_category": "CleanTech & Sustainability",
        "emerging_score": 9.2,
        "ai_resilience_score": 9.2,
        "projected_10yr_growth_pct": 27.5,
        "salary_entry_usd": 89000,
        "salary_mid_usd": 144000,
        "salary_senior_usd": 208000,
        "day_in_the_life_desc": "Optimizes high-voltage renewable energy grid distribution, manages distributed energy resource (DER) balance, and designs AI-driven dynamic load shedding and microgrid frequency regulation.",
        "required_streams": ["Science-PCM"],
        "required_high_school_subjects": ["Mathematics", "Physics", "Chemistry"],
        "degree_options": ["B.Tech in Electrical & Power Engineering", "B.S. in Energy Systems Engineering"],
        "key_competency_ids": ["sk-cbse-phys-11", "sk-renewable-energy", "sk-battery-tech", "sk-control-systems", "sk-machine-learning"],
        "key_project_ids": ["proj-battery-telemetry"],
        "pivot_options": [
            {"role_id": "role-ev-systems", "title": "CleanTech & Battery Systems Engineer", "domain": "CleanTech & Sustainability", "overlap_pct": 88, "pivot_time_months": 2, "ai_resilience_score": 9.3},
            {"role_id": "role-fusion-plasma", "title": "Nuclear Fusion Plasma Diagnostics Engineer", "domain": "CleanTech & Sustainability", "overlap_pct": 80, "pivot_time_months": 2, "ai_resilience_score": 9.6},
            {"role_id": "role-carbon-accounting", "title": "Climate Data & Carbon Accounting Auditor", "domain": "CleanTech & Sustainability", "overlap_pct": 75, "pivot_time_months": 3, "ai_resilience_score": 9.1}
        ]
    },
    {
        "id": "role-climate-tech",
        "slug": "carbon-capture-climate-solutions-engineer",
        "title": "Carbon Capture & Climate Solutions Engineer",
        "domain_category": "CleanTech & Sustainability",
        "emerging_score": 9.4,
        "ai_resilience_score": 9.4,
        "projected_10yr_growth_pct": 32.0,
        "salary_entry_usd": 91000,
        "salary_mid_usd": 146000,
        "salary_senior_usd": 212000,
        "day_in_the_life_desc": "Models direct air capture chemical adsorption dynamics, tracks planetary albedo via Earth observation satellites, and scales geological carbon sequestration repositories.",
        "required_streams": ["Science-PCM", "Science-PCMB"],
        "required_high_school_subjects": ["Chemistry", "Physics", "Mathematics"],
        "degree_options": ["B.Tech in Environmental Engineering", "B.S. in Earth & Planetary Sciences", "B.Tech in Chemical Engineering"],
        "key_competency_ids": ["sk-cbse-phys-11", "sk-renewable-energy", "sk-satellite-remote-sensing", "sk-calculus-multivar"],
        "key_project_ids": ["proj-battery-telemetry"],
        "pivot_options": [
            {"role_id": "role-carbon-accounting", "title": "Climate Data & Carbon Accounting Auditor", "domain": "CleanTech & Sustainability", "overlap_pct": 86, "pivot_time_months": 2, "ai_resilience_score": 9.1},
            {"role_id": "role-geospatial-ai", "title": "Satellite Remote Sensing & Geospatial AI Analyst", "domain": "Space & Astrophysics", "overlap_pct": 84, "pivot_time_months": 2, "ai_resilience_score": 9.3},
            {"role_id": "role-ev-systems", "title": "CleanTech & Battery Systems Engineer", "domain": "CleanTech & Sustainability", "overlap_pct": 78, "pivot_time_months": 3, "ai_resilience_score": 9.3}
        ]
    },
    {
        "id": "role-financial-risk",
        "slug": "quantitative-risk-financial-econometrician",
        "title": "Quantitative Risk Analyst & Financial Econometrician",
        "domain_category": "Finance, Economics & Strategy",
        "emerging_score": 8.9,
        "ai_resilience_score": 8.8,
        "projected_10yr_growth_pct": 21.5,
        "salary_entry_usd": 94000,
        "salary_mid_usd": 154000,
        "salary_senior_usd": 235000,
        "day_in_the_life_desc": "Formulates extreme value theory and value-at-risk (VaR) models, simulates macro credit default stress tests, and designs stochastic volatility surfaces for derivatives portfolios.",
        "required_streams": ["Commerce-with-Math", "Science-PCM"],
        "required_high_school_subjects": ["Mathematics", "Economics", "Statistics"],
        "degree_options": ["B.S. in Financial Mathematics", "B.A. in Quantitative Economics", "B.S. in Statistics"],
        "key_competency_ids": ["sk-cbse-math-10", "sk-prob-stats", "sk-quant-finance-econ", "sk-behavioral-economics", "sk-machine-learning"],
        "key_project_ids": ["proj-quant-backtester"],
        "pivot_options": [
            {"role_id": "role-quant-fintech", "title": "Quantitative Finance & Algorithmic Strategist", "domain": "Finance, Economics & Strategy", "overlap_pct": 90, "pivot_time_months": 2, "ai_resilience_score": 9.1},
            {"role_id": "role-data-scientist", "title": "Quantitative Data Scientist & Bayesian Analyst", "domain": "Artificial Intelligence & Data", "overlap_pct": 82, "pivot_time_months": 2, "ai_resilience_score": 8.9},
            {"role_id": "role-corp-strategy", "title": "Corporate Strategy & Management Consultant", "domain": "Finance, Economics & Strategy", "overlap_pct": 76, "pivot_time_months": 3, "ai_resilience_score": 8.6}
        ]
    },
    {
        "id": "role-ai-policy-governance",
        "slug": "ai-policy-tech-governance-strategist",
        "title": "AI Policy & Technology Governance Strategist",
        "domain_category": "Law, Policy & Governance",
        "emerging_score": 9.3,
        "ai_resilience_score": 9.6,
        "projected_10yr_growth_pct": 29.0,
        "salary_entry_usd": 88000,
        "salary_mid_usd": 142000,
        "salary_senior_usd": 210000,
        "day_in_the_life_desc": "Drafts international generative AI compliance treaties, audits automated systems for algorithmic bias, designs enterprise AI trust frameworks, and advises legislators on frontier technology risk.",
        "required_streams": ["Humanities-with-Law", "Humanities-with-Economics", "Commerce"],
        "required_high_school_subjects": ["Legal Studies", "Political Science", "Economics"],
        "degree_options": ["B.A. LL.B. (Hons.)", "B.S. in Public Policy & Technology Governance", "B.A. in Philosophy, Politics & Economics (PPE)"],
        "key_competency_ids": ["sk-legal-tech-nlp", "sk-cyber-security-ops", "sk-behavioral-economics", "sk-corporate-strategy"],
        "key_project_ids": ["proj-fullstack-app"],
        "pivot_options": [
            {"role_id": "role-computational-law", "title": "Computational Law & LegalTech NLP Architect", "domain": "Law, Policy & Governance", "overlap_pct": 88, "pivot_time_months": 2, "ai_resilience_score": 9.5},
            {"role_id": "role-corp-strategy", "title": "Corporate Strategy & Management Consultant", "domain": "Finance, Economics & Strategy", "overlap_pct": 82, "pivot_time_months": 2, "ai_resilience_score": 8.6},
            {"role_id": "role-ai-safety", "title": "AI Safety, Alignment & Interpretability Researcher", "domain": "Artificial Intelligence & Data", "overlap_pct": 78, "pivot_time_months": 3, "ai_resilience_score": 9.7}
        ]
    },
    {
        "id": "role-xr-spatial",
        "slug": "xr-spatial-computing-architect",
        "title": "XR Spatial Computing & Immersive Experience Architect",
        "domain_category": "Design, Creative Tech & Gaming",
        "emerging_score": 9.1,
        "ai_resilience_score": 8.8,
        "projected_10yr_growth_pct": 26.0,
        "salary_entry_usd": 88000,
        "salary_mid_usd": 142000,
        "salary_senior_usd": 205000,
        "day_in_the_life_desc": "Builds volumetric 3D interfaces for Apple Vision Pro and Meta Quest, crafts real-time physics interactions, and writes custom HLSL/GLSL shaders for ambient mixed-reality spaces.",
        "required_streams": ["Science-CS", "Humanities-with-Design", "Science-PCM"],
        "required_high_school_subjects": ["Mathematics", "Computer Science", "Design / Fine Arts"],
        "degree_options": ["B.S. in Interactive Media & Game Design", "B.Tech in Computer Science (Graphics)", "B.Des in Digital Experience"],
        "key_competency_ids": ["sk-linear-algebra", "sk-ui-ux-design", "sk-threejs-shaders", "sk-game-unreal-cpp", "sk-react-next"],
        "key_project_ids": ["proj-3d-bento-portfolio"],
        "pivot_options": [
            {"role_id": "role-game-dev", "title": "Spatial Computing & Unreal Engine Developer", "domain": "Design, Creative Tech & Gaming", "overlap_pct": 90, "pivot_time_months": 2, "ai_resilience_score": 8.8},
            {"role_id": "role-ui-engineer", "title": "Design Engineer & Creative Technologist", "domain": "Design, Creative Tech & Gaming", "overlap_pct": 88, "pivot_time_months": 2, "ai_resilience_score": 8.7},
            {"role_id": "role-product-designer", "title": "Principal Product & Systems Designer", "domain": "Design, Creative Tech & Gaming", "overlap_pct": 80, "pivot_time_months": 2, "ai_resilience_score": 8.9}
        ]
    },
    {
        "id": "role-creative-technologist",
        "slug": "creative-technologist-interactive-media",
        "title": "Creative Technologist & Interactive Media Artist",
        "domain_category": "Design, Creative Tech & Gaming",
        "emerging_score": 8.7,
        "ai_resilience_score": 9.0,
        "projected_10yr_growth_pct": 20.5,
        "salary_entry_usd": 80000,
        "salary_mid_usd": 128000,
        "salary_senior_usd": 182000,
        "day_in_the_life_desc": "Merges code, physical computing sensors, interactive LED light installations, generative algorithmic art, and tactile user interfaces for experiential exhibitions and creative agencies.",
        "required_streams": ["Humanities-with-Design", "Science-CS", "Open-Elective"],
        "required_high_school_subjects": ["Design / Fine Arts", "Computer Science", "Physics"],
        "degree_options": ["B.Des in Interaction Design", "B.F.A. in Digital Arts & Creative Code", "B.S. in Media Arts & Science"],
        "key_competency_ids": ["sk-html-css", "sk-js-foundations", "sk-ui-ux-design", "sk-threejs-shaders", "sk-microcontrollers-c"],
        "key_project_ids": ["proj-3d-bento-portfolio"],
        "pivot_options": [
            {"role_id": "role-ui-engineer", "title": "Design Engineer & Creative Technologist", "domain": "Design, Creative Tech & Gaming", "overlap_pct": 90, "pivot_time_months": 2, "ai_resilience_score": 8.7},
            {"role_id": "role-xr-spatial", "title": "XR Spatial Computing & Immersive Experience Architect", "domain": "Design, Creative Tech & Gaming", "overlap_pct": 82, "pivot_time_months": 2, "ai_resilience_score": 8.8},
            {"role_id": "role-product-designer", "title": "Principal Product & Systems Designer", "domain": "Design, Creative Tech & Gaming", "overlap_pct": 84, "pivot_time_months": 2, "ai_resilience_score": 8.9}
        ]
    }
]

# High school stream subject catalog
HIGH_SCHOOL_SUBJECTS = [
    {"id": "sub-math", "name": "Mathematics (Standard / Higher)", "streams": ["Science-PCM", "Science-PCMB", "Commerce-with-Math"]},
    {"id": "sub-phys", "name": "Physics", "streams": ["Science-PCM", "Science-PCB", "Science-PCMB"]},
    {"id": "sub-chem", "name": "Chemistry", "streams": ["Science-PCM", "Science-PCB", "Science-PCMB"]},
    {"id": "sub-bio", "name": "Biology", "streams": ["Science-PCB", "Science-PCMB"]},
    {"id": "sub-cs", "name": "Computer Science / Informatics", "streams": ["Science-PCM", "Science-CS", "Commerce-with-Math", "Humanities-with-Design"]},
    {"id": "sub-econ", "name": "Economics", "streams": ["Commerce", "Commerce-with-Math", "Humanities", "Humanities-with-Economics"]},
    {"id": "sub-acct", "name": "Accountancy & Business Studies", "streams": ["Commerce", "Commerce-with-Math"]},
    {"id": "sub-design", "name": "Design & Fine Arts", "streams": ["Humanities-with-Design", "Open-Elective"]},
    {"id": "sub-psych", "name": "Psychology & Behavioral Science", "streams": ["Humanities", "Humanities-with-Psychology", "Open-Elective"]},
    {"id": "sub-law", "name": "Legal Studies & Political Science", "streams": ["Humanities", "Humanities-with-Law"]},
    {"id": "sub-eng", "name": "English", "streams": ["Science-PCM", "Science-PCB", "Commerce", "Humanities", "General"]},
    {"id": "sub-stats", "name": "Statistics", "streams": ["Commerce-with-Math", "Science-PCM", "Commerce"]},
    {"id": "sub-env", "name": "Environmental Science", "streams": ["Science-PCB", "Humanities", "Open-Elective"]}
]

DEFAULT_STUDENT_PROFILE = {
    "student_id": "demo-learner-01",
    "name": "Demo Learner (Aarav)",
    "current_grade": 10,
    "active_stream": "Science-PCM",
    "target_career_id": "role-astrophysicist",
    "proven_skill_ids": ["sk-cbse-math-10", "sk-cbse-phys-11"],
    "in_progress_skill_ids": ["sk-linear-algebra", "sk-astrophysics-sim"],
    "completed_project_ids": ["proj-nbody-orbit-sim"]
}
