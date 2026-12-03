export const links = {
  github: "https://github.com/Saikishorep15",
  linkedin: "https://www.linkedin.com/in/saikishore-p-7a026331a",
};

export const navigation = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Skills", path: "/skills" },
  { label: "Experience", path: "/experience" },
  { label: "Projects", path: "/projects" },
  { label: "Research", path: "/research" },
  { label: "More", path: "/more" },
];

export const skillGroups = [
  {
    name: "Programming",
    icon: "code",
    intro: "Languages I use to think through problems and build practical tools.",
    skills: ["Python", "C"],
  },
  {
    name: "Artificial intelligence",
    icon: "sparkles",
    intro: "Areas I’m actively learning and applying through hands-on work.",
    skills: ["Machine Learning", "Deep Learning", "Generative AI", "Large Language Models", "Natural Language Processing", "Retrieval-Augmented Generation", "Prompt Engineering", "Computer Vision"],
  },
  {
    name: "Libraries & frameworks",
    icon: "layers",
    intro: "Tools for working with data, models, interfaces, and APIs.",
    skills: ["NumPy", "Pandas", "Scikit-learn", "OpenCV", "Hugging Face Transformers", "Flask", "React"],
  },
  {
    name: "Data & developer tools",
    icon: "database",
    intro: "The foundations I reach for when building and iterating.",
    skills: ["MySQL", "MongoDB", "GitHub", "VS Code", "Jupyter Notebook", "REST APIs"],
  },
];

export const projects = [
  {
    id: "healthai",
    number: "01",
    title: "AI-Powered Healthcare Prediction System",
    alias: "HealthAI Predict / BioNexa",
    category: "Healthcare AI",
    image: "/assets/healthcare.svg",
    imageLabel: "Illustrative healthcare-AI artwork — not a project screenshot",
    summary: "An educational concept exploring how machine learning and language technologies could support an understandable health prediction workflow.",
    stack: ["Python", "Machine Learning", "NLP", "LLMs"],
    sections: [
      { title: "The challenge", body: "Health information can be complex to interpret. This project explores an educational prototype for presenting a structured prediction workflow alongside clear, accessible explanations." },
      { title: "The approach", body: "A proposed pipeline organizes input preparation, feature extraction, model inference, and an explanation layer. Natural language processing and large language models are explored as ways to make outputs easier to understand—not as replacements for clinical judgement." },
      { title: "System architecture", body: "The illustrative architecture separates data validation and preprocessing, feature engineering, a prediction component, and a user-facing explanation layer. Specific datasets, deployed services, and clinical validation are not represented here." },
      { title: "Responsible use", body: "This is an educational prototype concept, not a medical device or diagnostic tool. It must not be used to make healthcare decisions; any real clinical use would require expert review, appropriate validation, and regulatory oversight." },
    ],
  },
  {
    id: "cctv",
    number: "02",
    title: "AI-Based CCTV Surveillance System",
    alias: "Computer vision exploration",
    category: "Computer vision",
    image: "/assets/vision.svg",
    imageLabel: "Illustrative computer-vision artwork — not a project screenshot",
    summary: "A computer-vision project focused on exploring object detection, tracking, and video processing with Python and OpenCV.",
    stack: ["Python", "OpenCV", "Computer Vision", "Video Processing"],
    sections: [
      { title: "Project overview", body: "This project explores how computer-vision techniques can be applied to CCTV-style video streams, with a focus on understanding frame processing, object detection, and object tracking." },
      { title: "Technical architecture", body: "The conceptual pipeline reads video frames, applies image preprocessing, runs an object-detection stage, and associates detections across frames for tracking. The illustration is a design visualization, not a captured project output." },
      { title: "Current scope", body: "No performance metrics, deployed monitoring features, or public source repository have been supplied. Any surveillance application requires careful consideration of privacy, consent, data retention, and applicable law." },
    ],
  },
];

export const certificates = [
  { title: "Generative AI", issuer: "Udemy", year: "2026", art: "/assets/generative.svg" },
  { title: "Large Language Models", issuer: "NVIDIA Deep Learning Institute", year: "2025", art: "/assets/research.svg" },
  { title: "Prompt Engineering for Generative AI", issuer: "Simplilearn", year: "2025", art: "/assets/ai-orbit.svg" },
];

export const researchAreas = [
  "Healthcare AI and responsible prediction",
  "Natural language processing and large language models",
  "Retrieval-augmented generation and knowledge access",
  "Computer vision for practical applications",
];

export const milestones = [
  { label: "Engineering foundations", detail: "Bachelor of Engineering studies in Information Science and Engineering." },
  { label: "Building with Python", detail: "Developing practical programming, data, and machine-learning skills." },
  { label: "AI internship", detail: "Contributing to AI and NLP applications with CodeC Technologies." },
  { label: "Exploring what’s next", detail: "Continuing to learn across generative AI, LLMs, and computer vision." },
];

export const education = {
  degree: "Bachelor of Engineering",
  stream: "Information Science and Engineering",
  institution: "Institution and study dates not yet supplied",
  note: "Academic results and additional accomplishments will be added when confirmed.",
};
