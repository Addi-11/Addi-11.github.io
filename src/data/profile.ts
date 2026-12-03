export const profile = {
  name: "Aditi Singh",
  initials: "AS",
  role: "ML Engineer",
  tagline: "Building toward deep-learning research.",
  // Cycled in the animated hero subtitle.
  roles: [
    "ML systems → research",
    "LLM inference & efficiency",
    "Mechanistic interpretability",
    "M.S. CS @ Georgia Tech",
  ],
  location: "Bangalore, India",
  email: "aditi.nith11@gmail.com",
  cvUrl:
    "https://drive.google.com/file/d/1o-civ78IcpaNnxPSZEGbIuiMtjgzYVYS/view?usp=drive_link",
  intro:
    "I'm an ML engineer working where systems meet research. I spent four years on Microsoft's Azure AI Platform scaling LLM inference and evaluation, and I now build agentic LLM systems on the Finance AI team at InMobi. I'm also doing an M.S. in Computer Science at Georgia Tech, where my interpretability work with Roopa G was accepted at CAISc 2026.",
  focus:
    "I build and serve large models, and increasingly I want to know why they work. My research spans mechanistic interpretability and LLM efficiency, with a published paper and a granted patent so far. I'm looking for a research-assistant or research-engineering role to make that my full-time work.",
};

export const socials = [
  {
    label: "GitHub",
    href: "https://github.com/Addi-11",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/aditi-singh4098",
    icon: "linkedin",
  },
  {
    label: "Email",
    href: "mailto:aditi.nith11@gmail.com",
    icon: "mail",
  },
  {
    label: "Medium",
    href: "https://medium.com/@addi_s",
    icon: "medium",
  },
  {
    label: "Goodreads",
    href: "https://www.goodreads.com/user/show/151890528-addi",
    icon: "book",
  },
];

export type Experience = {
  org: string;
  role: string;
  period: string;
  logo?: string;
  points: string[];
  current?: boolean;
};

export const experience: Experience[] = [
  {
    org: "InMobi - Finance AI",
    role: "Software Development Engineer II",
    period: "2026 - Present",
    current: true,
    points: [
      // TODO(Aditi): add before/after numbers (latency, cost per query, success rate, query coverage).
      "Own DataLens, a conversational BI product that turns natural-language questions into live dashboards over the company's finance data.",
      "Re-architected it from a pipeline of 8+ single-purpose LLM agents into a single tool-using agent loop, removing hand-off failures between agents and making new capabilities a matter of adding tools rather than agents.",
    ],
  },
  {
    org: "Microsoft India - Azure AI Platform",
    role: "Software Development Engineer I",
    period: "2022 - 2026",
    logo: "/images/job-logo/microsoft.png",
    points: [
      "Scaled a foundation-model inference engine on vLLM with multi-modal support (Phi-4, Llama-3, Llama-4) for production workloads.",
      "Built production-grade deployment templates and containerized solutions for NVIDIA NIM and TensorRT, accelerating LLM deployment on Azure AI Studio.",
      "Architected a quota-management service enabling automated resource allocation across 1000+ GPT model deployments.",
      "Led an automated model-onboarding pipeline in Azure DevOps using mlflow, cutting onboarding time in AzureML Studio by 67%.",
      "Directed evaluation initiatives, designing LLM-as-a-Judge metrics (relevance, groundedness, RAI) and contributing Python metrics to the azureml-metrics library, reducing manual effort by 40%+.",
    ],
  },
  {
    org: "Amazon - Payment Products",
    role: "Software Development Intern",
    period: "2022",
    logo: "/images/job-logo/amazon.svg",
    points: [
      "Built the Amazon Insurance mobile app frontend in React with 10+ reusable components, partnering with UX designers and senior engineers to align technical design with customer requirements.",
    ],
  },
  {
    org: "IIT Kanpur - Center for Energy Regulation",
    role: "Research Intern",
    period: "2021",
    logo: "/images/job-logo/iit_kanpur.png",
    points: [
      "Developed a Python framework to map the center's regulatory opinions within policy documents, supporting compliance assessment.",
      "Applied NLP libraries (NLTK, spaCy, gensim) for text analysis and opinion mining.",
    ],
  },
];

export type Education = {
  org: string;
  degree: string;
  period: string;
  logo?: string;
  detail: string;
  coursework?: string[];
};

export const education: Education[] = [
  {
    org: "Georgia Institute of Technology",
    degree: "M.S. Computer Science - Machine Learning",
    period: "2025 - 2027 (expected)",
    detail: "GPA 4.0 / 4.0.",
    coursework: [
      "Reinforcement Learning",
      "Machine Learning",
      "Deep Learning",
      "Quantum Computing",
      "Research (CS 8903)",
    ],
  },
  {
    org: "National Institute of Technology, Hamirpur",
    degree: "B.Tech in Computer Science",
    period: "2018 - 2022",
    logo: "/images/job-logo/nith.png",
    detail: "Graduated with a CGPA of 9.08 / 10.0.",
  },
];

export type Publication = {
  title: string;
  authors: string;
  venue: string;
  year: string;
  kind: "Paper" | "Patent";
  summary: string;
  links?: { label: string; href: string }[];
};

export const publications: Publication[] = [
  {
    title: "Directional Universality Without Geometric Universality",
    // TODO(Aditi): confirm author order.
    authors: "Aditi Singh, Roopa G",
    venue: "CAISc 2026",
    year: "2026",
    kind: "Paper",
    summary:
      "Mechanistic interpretability work on what is and isn't shared across models' internal representations.",
    // TODO(Aditi): add { label: "PDF", href: "..." } and/or arXiv / code links.
    links: [],
  },
  {
    title: "MuxyGPT: Hierarchical Multiplexer Layer for Efficient LLMs",
    authors: "Aditi Singh",
    // TODO(Aditi): replace with the patent number, e.g. "Patent No. XXXXXXX".
    venue: "Granted patent",
    year: "",
    kind: "Patent",
    summary:
      "A routed, hierarchical unembedding layer that cuts output-layer compute in GPT-style models.",
    links: [],
  },
];

export type Project = {
  title: string;
  blurb: string;
  tags: string[];
  href?: string;
  image?: string;
  featured?: boolean;
  linkLabel?: string;
};

export const projects: Project[] = [
  {
    title: "MuxyGPT - Hierarchical Multiplexer Layer",
    blurb:
      "A hierarchical unembedding layer with multiplex routing. Starting from GPT-2 124M, I replaced the final projection with a router and multiplexer, cutting FLOPs by 16% while matching the baseline on HellaSwag (0.310 vs 0.306) after training on FineWeb-Edu. The design is now a granted patent.",
    tags: ["Patent", "LLMs", "Mixture-of-Experts", "Efficiency"],
    image: "/images/projects-logo/muxy-gpt.gif",
    featured: true,
  },
  {
    title: "Cortex - Multimodal Medical Reasoning Agent",
    blurb:
      "A vision-language agent that reasons jointly over medical images and text by selecting tools from a 487-tool biomedical library. I fine-tuned the VLM with SFT followed by RL for tool grounding, reaching 58.2% on MedInstQA, 6.3 points above SFT alone. Built for a NeurIPS competition as my Georgia Tech Deep Learning project.",
    tags: ["Multimodal", "Vision-Language", "Reinforcement Learning", "Agents"],
    featured: true,
  },
  {
    title: "GPT-2 124M from Scratch",
    blurb:
      "Reproduced GPT-2 124M from scratch in PyTorch, following Karpathy's build-nanogpt, and used it as a testbed for my own architecture experiments. Multi-GPU training with DDP, FlashAttention, ahead-of-time compilation and a cosine LR schedule reaches 0.306 on HellaSwag.",
    tags: ["LLMs", "Pretraining", "PyTorch", "Systems"],
    href: "https://github.com/Addi-11/build-nanogpt",
    image: "/images/projects-logo/gpt2-pretrain.gif",
    featured: true,
  },
  {
    title: "Neural Style Transfer",
    blurb:
      "TensorFlow implementation of 'A Neural Algorithm of Artistic Style', synthesizing images by optimizing content and style representations from a pretrained CNN.",
    tags: ["Generative", "Computer Vision", "TensorFlow"],
    href: "https://github.com/Addi-11/Neural_Style_Transfer",
    image: "/images/projects-logo/style-transfer.gif",
  },
  {
    title: "Pix2Pix Image Translation",
    blurb:
      "Conditional GAN for image-to-image translation following Isola et al., learning mappings such as sketches to photos and maps to aerial imagery.",
    tags: ["Generative", "cGAN", "Computer Vision"],
    href: "https://github.com/Addi-11/Image_Translation",
    image: "/images/projects-logo/pix2pix.gif",
  },
  {
    title: "DCGAN Digit Generation",
    blurb:
      "Deep Convolutional GAN built with the Keras Sequential API to generate handwritten digits, exploring stable adversarial training.",
    tags: ["Generative", "GAN", "Keras"],
    href: "https://github.com/Addi-11/Image_Generation",
    image: "/images/projects-logo/dcgan.gif",
  },
  {
    title: "Face Recognition",
    blurb:
      "Detection, extraction, and identification of faces using MTCNN for detection and a deep CNN for recognition.",
    tags: ["Computer Vision", "CNN"],
    href: "https://github.com/Addi-11/Face-Recognition",
    image: "/images/projects-logo/face-recogn.gif",
  },
  {
    title: "Depression Support Chatbot",
    blurb:
      "Encoder-decoder RNN with Bahdanau attention trained on Reddit data to provide supportive conversation, exploring sequence-to-sequence modeling.",
    tags: ["NLP", "Seq2Seq", "Attention"],
    href: "https://github.com/Addi-11/Depression-chatbot",
    image: "/images/projects-logo/chatbot.gif",
  },
  {
    title: "CartPole Actor-Critic",
    blurb:
      "Implemented the Actor-Critic (TD-learning) algorithm in TensorFlow and trained an agent on the OpenAI Gym CartPole environment as a hands-on study of RL fundamentals.",
    tags: ["Reinforcement Learning", "TensorFlow"],
    href: "https://github.com/Addi-11/OpenAI-envs",
    image: "/images/projects-logo/cartpole.gif",
  },
  {
    title: "Rock-Paper-Scissors Q-Learning",
    blurb:
      "Q-learning agent modeling RPS as a Markov Decision Process, filling a Q-table via the Bellman equation to outplay opponents.",
    tags: ["Reinforcement Learning", "MDP"],
    href: "https://github.com/Addi-11/Rock-Paper-Scissors",
    image: "/images/projects-logo/rps.gif",
  },
];

export type SkillGroup = { label: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["Python", "C / C++", "CUDA", "Go", "JavaScript", "SQL"],
  },
  {
    label: "ML / DL",
    items: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "scikit-learn",
      "mlflow",
      "PyTorch DDP",
    ],
  },
  {
    label: "ML infra & systems",
    items: [
      "vLLM",
      "TensorRT",
      "Kubernetes",
      "Docker",
      "Azure DevOps",
      "Azure Service Fabric",
    ],
  },
  {
    label: "Research areas",
    items: [
      "Mechanistic Interpretability",
      "LLM Inference & Efficiency",
      "Reinforcement Learning",
      "Multimodal / Vision-Language",
      "Agentic LLM Systems",
      "Generative Models",
    ],
  },
];
