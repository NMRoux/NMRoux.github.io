import clinigraphArt from '../assets/images/proj_clinigraph_1797375641752.jpg'
import helixlabArt from '../assets/images/proj_helixlab_1797375639977.jpg'
import mixlabArt from '../assets/images/proj_mixlab_1797375640409.jpg'
import myopaceArt from '../assets/images/proj_myopace_1797375640865.jpg'
import epochArchitectArt from '../assets/images/proj_epoch_architect_1797375641307.jpg'
import microscopyArt from '../assets/images/alt_medical_microscopy_1797375201810.jpg'
import natureArt from '../assets/images/alt_nature_vision_1797375201399.jpg'
import nlpArt from '../assets/images/alt_scientific_nlp_1797375203570.jpg'
import financeArt from '../assets/images/alt_paris_finance_1797375203701.jpg'
import engineeringArt from '../assets/images/alt_cloud_data_1797375203824.jpg'
import biomedicalArt from '../assets/images/alt_robotics_bio_1797375203557.jpg'

export type Category =
  | 'Computer Vision'
  | 'NLP & Text'
  | 'Finance & Analytics'
  | 'Data Engineering & Cloud'
  | 'Engineering & Systems'

export type ArtKey =
  | 'clinigraph'
  | 'helixlab'
  | 'mixlab'
  | 'myopace'
  | 'epoch'
  | 'microscopy'
  | 'nature'
  | 'nlp'
  | 'finance'
  | 'engineering'
  | 'biomedical'

export interface Project {
  id: string
  name: string
  subtitle: string
  category: Category
  art: ArtKey
  summary: string
  context: string
  approach: string
  tools: readonly string[]
  repoUrl: string
  repoLabel: string
}

export interface Capability {
  id: string
  title: string
  description: string
}

export interface Credential {
  title: string
  institution: string
  kind: string
  url: string
}

export interface SocialLink {
  name: string
  handle: string
  url: string
}

export const GITHUB_URL = 'https://github.com/NMRoux'

export const projectArt: Record<ArtKey, { src: string; alt: string; plate: string }> = {
  clinigraph: {
    src: clinigraphArt,
    alt: 'Olive linen clinical archive binders, translucent anatomical chart overlays, and index cards arranged on dark stone.',
    plate: 'Plate I · Clinical Document & Agent Workflows',
  },
  helixlab: {
    src: helixlabArt,
    alt: 'Precision three-blade matte titanium propeller rotor inside a dark wind tunnel rig with soft airflow streamlines.',
    plate: 'Plate II · Propeller Physics & Fluid Dynamics',
  },
  mixlab: {
    src: mixlabArt,
    alt: 'Brushed bronze calibration weights ascending stepped travertine blocks along a geometric optimization curve.',
    plate: 'Plate III · Multi-Objective Media Optimization',
  },
  myopace: {
    src: myopaceArt,
    alt: 'Borosilicate laboratory vial, natural linen recovery wrap, and matte slate stopwatch resting on travertine stone.',
    plate: 'Plate IV · Metabolic & Muscle Recovery Tracking',
  },
  epoch: {
    src: epochArchitectArt,
    alt: 'Hand-sculpted travertine relief continents set over a dark patinated bronze cartographic globe.',
    plate: 'Plate V · Cartographic 3D Planetary Simulation',
  },
  microscopy: {
    src: microscopyArt,
    alt: 'Optical microscopy slide showing stained blood cells and kidney glomerular tissue in muted olive and warm cream tones.',
    plate: 'Plate VI · Cellular & Tissue Microscopy',
  },
  nature: {
    src: natureArt,
    alt: 'Close-up botanical study of veined orchard leaves in soft overcast light with desaturated sage-olive grading.',
    plate: 'Plate VII · Ecological & Pattern Vision',
  },
  nlp: {
    src: nlpArt,
    alt: 'Open archival scientific research journals stacked on warm stone under diffused studio window light.',
    plate: 'Plate VIII · Scientific Corpus & Language',
  },
  finance: {
    src: financeArt,
    alt: 'Aerial view of Parisian Haussmann zinc rooftops and geometric limestone boulevards in soft morning mist.',
    plate: 'Plate IX · Urban & Quantitative Analytics',
  },
  engineering: {
    src: engineeringArt,
    alt: 'Minimalist data center server racks and neatly routed matte black network conduits in a quiet corridor.',
    plate: 'Plate X · Cloud & Data Infrastructure',
  },
  biomedical: {
    src: biomedicalArt,
    alt: 'Precision articulated robotic arm beside laboratory glassware on a dark honed slate engineering workbench.',
    plate: 'Plate XI · Robotics & Biomedical Systems',
  },
}

export const categories: readonly Category[] = [
  'Computer Vision',
  'NLP & Text',
  'Finance & Analytics',
  'Data Engineering & Cloud',
  'Engineering & Systems',
]

export const projects: readonly Project[] = [
  {
    id: '01',
    name: 'CliniGraph',
    subtitle: 'Hospital & clinic agentic document workflow manager',
    category: 'Data Engineering & Cloud',
    art: 'clinigraph',
    summary:
      'Local-first healthcare document orchestration running multimodal OCR, per-type PostgreSQL vector tables, and Python state-graph agents.',
    context:
      'Clinical operations rely on heterogeneous records that require strict schema validation, data-dictionary compliance, and privacy-conscious local-first deployment before ever touching external clouds.',
    approach:
      'Built an open-source full-stack workflow manager pairing a confined Linux intake directory and PostgreSQL/Cloud SQL per-type tables with multimodal OCR, editable clinical data dictionaries, a live Python 3.11 state-graph engine, and standalone FastAPI + LangGraph production export.',
    tools: ['Python', 'LangGraph', 'FastAPI', 'PostgreSQL', 'TypeScript'],
    repoUrl: `${GITHUB_URL}/clinigraph_agent`,
    repoLabel: 'View repository',
  },
  {
    id: '02',
    name: 'HelixLab',
    subtitle: 'GPU-accelerated 3D propeller physics & fluid dynamics workbench',
    category: 'Engineering & Systems',
    art: 'helixlab',
    summary:
      'Dual-medium air and water 3D propeller design, custom airfoil modeling, real-time GPU flow simulation, and tunnel validation studio.',
    context:
      'Evaluating custom blade geometry across aerodynamic and hydrodynamic regimes typically requires switching between heavy CAD tools, offline solvers, and separate visualization software.',
    approach:
      'Engineered a hybrid architecture combining a live browser studio (React 19, Three.js, WebGPU/WebGL2 shaders) with a native Tauri v2 desktop runtime in Rust, Rayon parallel physics sweeps, and wgpu Vulkan/Metal/DirectX 12 compute shaders.',
    tools: ['TypeScript', 'Three.js', 'Rust', 'Tauri v2', 'WebGPU'],
    repoUrl: `${GITHUB_URL}/helixlab`,
    repoLabel: 'View repository',
  },
  {
    id: '03',
    name: 'MixLab',
    subtitle: 'Marketing mix modeling & multi-objective ad budget optimization',
    category: 'Finance & Analytics',
    art: 'mixlab',
    summary:
      'Full-stack marketing science console unifying daily/weekly CSV alignment, Bayesian & econometric MMM, and NSGA-II budget optimization.',
    context:
      'Marketing teams face misaligned reporting cadences across spend, sales, and macroeconomic signals, making transparent attribution and revenue-vs-volume budget allocation hard to validate.',
    approach:
      'Combined a Python econometric and Bayesian media-mix modeling engine (with exact ISO-week alignment and randomized out-of-sample backtesting) with pymoo/NSGA-II multi-objective Pareto optimization inside a React and TypeScript quantitative console.',
    tools: ['Python', 'Bayesian MMM', 'NSGA-II', 'TypeScript', 'Recharts'],
    repoUrl: `${GITHUB_URL}/mixlab`,
    repoLabel: 'View repository',
  },
  {
    id: '04',
    name: 'MyoPace',
    subtitle: 'Offline-first PWA for rhabdomyolysis & muscle recovery tracking',
    category: 'Engineering & Systems',
    art: 'myopace',
    summary:
      'Privacy-first Android PWA logging metabolic and muscle recovery vitals, urine dipstick indicators, soreness, and custom exercises entirely on-device.',
    context:
      'Individuals monitoring intense physical recovery or warning indicators linked to rhabdomyolysis need a calm, frictionless way to record self-reported markers without sending sensitive health logs to cloud servers.',
    approach:
      'Designed an installable offline-first Progressive Web App in React and TypeScript with 100% on-device local storage, structured tracking for dipstick readings, soreness trends, and exercise logs, and zero external data transmission.',
    tools: ['TypeScript', 'React', 'PWA', 'Offline-First', 'Health Tracking'],
    repoUrl: `${GITHUB_URL}/rhabdomyolisis_app`,
    repoLabel: 'View repository',
  },
  {
    id: '05',
    name: 'Aethel: Epoch Architect',
    subtitle: 'Minimalist 3D planetary grand strategy & civilization simulation',
    category: 'Engineering & Systems',
    art: 'epoch',
    summary:
      'Procedurally generated 10,000-tile cartographic 3D globe where players guide civilizations across five historical ages via high-level doctrines.',
    context:
      'Traditional grand strategy games often bog down in unit micromanagement rather than letting players steer long-arc historical shifts through doctrine, technology, and diplomacy.',
    approach:
      'Built a tactile Three.js spherical relief globe with distortion-free dot-product terrain stamping, Farthest Point Sampling world generation, offscreen terrain caching for 60 FPS rendering, and emergent civilization mechanics across five epochs.',
    tools: ['TypeScript', 'Three.js', 'WebGL', 'Procedural Generation', 'React'],
    repoUrl: `${GITHUB_URL}/epoch_architect`,
    repoLabel: 'View repository',
  },
  {
    id: '06',
    name: 'Cell Classification in Leukemia',
    subtitle: 'Image classification for blood cell diagnostics',
    category: 'Computer Vision',
    art: 'microscopy',
    summary: 'Deep learning pipeline distinguishing healthy and leukemic blood cells, packaged for clinical exploration.',
    context:
      'Cell classification in leukemia remains challenging because healthy and malignant cells share close visual similarities, making manual review slow and prone to human error.',
    approach:
      'Evaluated progressively more expressive machine learning and neural network classifiers to assist cell screening, then wrapped the model in a Flask web service and Docker container for reproducible exploration and deployment.',
    tools: ['Python', 'Neural Networks', 'Image Classification', 'Flask', 'Docker'],
    repoUrl: GITHUB_URL,
    repoLabel: 'View on GitHub',
  },
  {
    id: '07',
    name: 'Kidney Glomerulus Segmentation',
    subtitle: 'Instance segmentation across high-resolution microscopy slides',
    category: 'Computer Vision',
    art: 'microscopy',
    summary: 'Mask R-CNN pipeline detecting glomerulus structures inside multi-hundred-megabyte HuBMAP tissue scans.',
    context:
      'Originating from the HuBMAP initiative to map the human body at cellular resolution, this challenge combined massive microscopy files (hundreds of megabytes each) with only 8 training slides.',
    approach:
      'Turned the resolution constraint into an advantage by tiling whole-slide scans into smaller annotated and augmented patches, then training a Detectron2 Mask R-CNN instance segmentation model to identify full and partial glomeruli.',
    tools: ['Python', 'Detectron2', 'Mask R-CNN', 'Medical Imaging'],
    repoUrl: GITHUB_URL,
    repoLabel: 'View on GitHub',
  },
  {
    id: '08',
    name: 'Plant Pathology',
    subtitle: 'Identifying parasites and bacterial infestation in apple orchards',
    category: 'Computer Vision',
    art: 'nature',
    summary: 'Augmented convolutional vision models classifying leaf disease under real-world lighting and background shifts.',
    context:
      'Field-captured foliage exhibits wide variation in leaf color, morphology, infection stage, non-uniform backgrounds, and changing natural illumination.',
    approach:
      'Expanded training diversity through targeted image augmentations—adjusting brightness, rotation, noise, and contrast—before benchmarking transfer learning architectures against custom-trained neural networks.',
    tools: ['Python', 'Computer Vision', 'Transfer Learning', 'Neural Networks'],
    repoUrl: GITHUB_URL,
    repoLabel: 'View on GitHub',
  },
  {
    id: '09',
    name: 'Wildlife Preservation',
    subtitle: 'Automated population counting via aerial object detection',
    category: 'Computer Vision',
    art: 'nature',
    summary: 'Aerial object counting combining clustering baselines and Detectron2 bounding boxes for marine wildlife surveys.',
    context:
      'Conservation teams rely on accurate censuses across colonies of thousands of animals, where manual field counts are expensive and difficult to repeat consistently.',
    approach:
      'Established baseline seal counts using K-Means clustering while tuning distance metrics, then generated COCO-compatible bounding box annotations to train a dedicated Detectron2 object detection model.',
    tools: ['Python', 'Detectron2', 'COCO', 'Object Detection', 'K-Means'],
    repoUrl: GITHUB_URL,
    repoLabel: 'View on GitHub',
  },
  {
    id: '10',
    name: 'Conway’s Reverse Game',
    subtitle: 'Inferring prior cellular automaton states with deep learning',
    category: 'Computer Vision',
    art: 'nature',
    summary: 'Iterative convolutional frame-prediction network trained to reconstruct earlier Game of Life grid states.',
    context:
      'Conway’s Game of Life evolves deterministically forward on a 25×25 grid; reversing that evolution tests whether deep neural networks can recover hidden initial configurations.',
    approach:
      'Modeled reverse evolution like video frame prediction by extracting single-step transitions and feeding predictions recursively through a CNN, showing how initial grid sparsity governs reconstruction accuracy.',
    tools: ['Python', 'CNN', 'Image Prediction', 'Deep Learning'],
    repoUrl: GITHUB_URL,
    repoLabel: 'View on GitHub',
  },
  {
    id: '11',
    name: 'NLP in Scientific Publications',
    subtitle: 'Detecting public dataset citations across research papers',
    category: 'NLP & Text',
    art: 'nlp',
    summary: 'Custom Named Entity Recognition pipeline mitigating catastrophic forgetting across 14,000 scientific articles.',
    context:
      'Built for the Coleridge Initiative Kaggle competition to trace how publicly funded datasets are cited across scientific literature and where they drive measurable societal impact.',
    approach:
      'Trained a custom NER workflow with spaCy and Flair. To prevent catastrophic forgetting when fine-tuning pre-trained weights on narrow dataset labels, baseline entities were extracted first and reconciled with newly labeled dataset mentions.',
    tools: ['Python', 'NLP', 'spaCy', 'Flair', 'Custom NER'],
    repoUrl: GITHUB_URL,
    repoLabel: 'View on GitHub',
  },
  {
    id: '12',
    name: 'Disaster Tweet Classification',
    subtitle: 'Identifying real-time emergency signals in social posts',
    category: 'NLP & Text',
    art: 'nlp',
    summary: 'Containerized NLP classification service separating genuine emergency tweets from figurative language.',
    context:
      'Public social networks surface real-time updates during unfolding crises, giving emergency services an early signal when genuine reports can be separated from everyday metaphors.',
    approach:
      'Built text cleaning and vectorization pipelines feeding supervised binary classifiers, then deployed the trained inference workflow via Flask, Docker, and Google Cloud Platform.',
    tools: ['Python', 'NLP', 'Flask', 'Docker', 'GCP'],
    repoUrl: GITHUB_URL,
    repoLabel: 'View on GitHub',
  },
  {
    id: '13',
    name: 'Parisian Property Prices',
    subtitle: 'Street-level geospatial mapping and price prediction',
    category: 'Finance & Analytics',
    art: 'finance',
    summary: 'Geospatial real-estate maps, TensorFlow fair-price modeling, and scraped rental yield analysis for Paris.',
    context:
      'Using five years of open French government property transaction records, this project mapped neighborhood pricing structure and evaluated fair purchase prices for real apartment hunting.',
    approach:
      'Extracted a Paris geospatial subset for street-by-street GeoPandas and Folium mapping, trained a multilayer TensorFlow neural network on property attributes and coordinates, and scraped rental listings with BeautifulSoup to compare investment yields.',
    tools: ['Python', 'TensorFlow', 'GeoPandas', 'Folium', 'BeautifulSoup'],
    repoUrl: GITHUB_URL,
    repoLabel: 'View on GitHub',
  },
  {
    id: '14',
    name: 'Momentum Trading Strategies',
    subtitle: 'Decomposing abnormal excess returns in equity momentum',
    category: 'Finance & Analytics',
    art: 'finance',
    summary: 'Quantitative backtesting in R investigating market-cap and price drivers of 6-month stock momentum.',
    context:
      'Simple momentum rules—buying top-performing equities over 6 months and shorting bottom performers—have historically generated abnormal returns before transaction costs.',
    approach:
      'Replicated and backtested momentum portfolios across Center for Research in Security Prices (CRSP) datasets in R, segmenting stocks by market capitalization, share price, and structural characteristics to isolate performance drivers.',
    tools: ['R', 'RStudio', 'Backtesting', 'CRSP', 'Quantitative Finance'],
    repoUrl: GITHUB_URL,
    repoLabel: 'View on GitHub',
  },
  {
    id: '15',
    name: 'Home Credit Scoring & API',
    subtitle: 'Interactive model serving and explainability dashboard',
    category: 'Finance & Analytics',
    art: 'finance',
    summary: 'End-to-end credit scoring proof of concept pairing a lightweight HUG REST API with a Dash Plotly web app.',
    context:
      'Machine learning models become actionable only when users can query live predictions and inspect how underlying features influenced a credit risk decision.',
    approach:
      'Designed and hosted a cloud API using the lightweight HUG framework serving the trained scoring model and reference data, paired with a Heroku-hosted Dash Plotly interface for interactive risk explanation.',
    tools: ['Python', 'HUG API', 'Dash Plotly', 'Heroku', 'Cloud'],
    repoUrl: GITHUB_URL,
    repoLabel: 'View on GitHub',
  },
  {
    id: '16',
    name: 'Open-Source Data Stack',
    subtitle: 'Containerized orchestration, ingestion, and SQL transformation',
    category: 'Data Engineering & Cloud',
    art: 'engineering',
    summary: 'Self-hosted modern data stack combining Airflow, Airbyte, dbt, and PostgreSQL inside Docker containers.',
    context:
      'Growing teams often weigh costly commercial data platforms against building flexible internal infrastructure before their analytics maturity justifies enterprise licenses.',
    approach:
      'Implemented a modular Docker-based open-source stack: Apache Airflow for scheduled DAG orchestration, Airbyte for database connectors, dbt for version-controlled and tested SQL transformations, and PostgreSQL for analytical storage.',
    tools: ['Airflow', 'Airbyte', 'dbt', 'PostgreSQL', 'Docker'],
    repoUrl: GITHUB_URL,
    repoLabel: 'View on GitHub',
  },
  {
    id: '17',
    name: 'AWS Cloud ML Deployment',
    subtitle: 'Distributed deep-learning feature extraction on AWS EMR',
    category: 'Data Engineering & Cloud',
    art: 'engineering',
    summary: 'Scalable PySpark computer vision pipeline linking AWS S3 image storage with distributed EMR clusters.',
    context:
      'Transitioning trained vision models from a single workstation to production cloud infrastructure requires resilient storage, parallel compute, and repeatable data access.',
    approach:
      'Configured an AWS architecture storing image arrays in S3 and running distributed PySpark jobs across an EMR cluster, extracting deep representations via VGG16 followed by dimensionality reduction for visualization.',
    tools: ['PySpark', 'AWS S3', 'AWS EMR', 'VGG16', 'Python'],
    repoUrl: GITHUB_URL,
    repoLabel: 'View on GitHub',
  },
  {
    id: '18',
    name: 'Neurorehabilitation Robot',
    subtitle: 'Interactive autonomous assistant for post-stroke recovery',
    category: 'Engineering & Systems',
    art: 'biomedical',
    summary: 'C++ robotics platform combining an iRobot base, ultrasonic sensing, and a custom robotic arm for therapy.',
    context:
      'Post-stroke neurorehabilitation demands repetitive, physically demanding exercises where sustaining patient engagement directly supports recovery.',
    approach:
      'Developed an autonomous social robot in C++ on top of an iRobot mobility platform, integrating two custom hardware modules: an ultrasound obstacle-detection circuit for controlled-environment mapping and a robotic arm for object interaction.',
    tools: ['C++', 'Robotics', 'Spatial Mapping', 'Ultrasound'],
    repoUrl: GITHUB_URL,
    repoLabel: 'View on GitHub',
  },
  {
    id: '19',
    name: 'DNA / RNA Sequence Matching',
    subtitle: 'Mobile pairwise sequence alignment for bioinformatics',
    category: 'Engineering & Systems',
    art: 'biomedical',
    summary: 'Native Java Android application implementing the Needleman-Wunsch global alignment algorithm.',
    context:
      'Created during biomedical engineering coursework to translate foundational sequence alignment methods into a portable interactive utility.',
    approach:
      'Built an Android SDK application in Java implementing dynamic-programming global alignment via the Needleman-Wunsch algorithm to compare and score DNA and RNA strands.',
    tools: ['Java', 'Android SDK', 'Bioinformatics', 'Needleman-Wunsch'],
    repoUrl: GITHUB_URL,
    repoLabel: 'View on GitHub',
  },
  {
    id: '20',
    name: 'Personal Portfolio Website',
    subtitle: 'Interactive portfolio architecture for ML & engineering work',
    category: 'Engineering & Systems',
    art: 'biomedical',
    summary: 'Continuous personal portfolio evolving from static HTML/Bootstrap filtering into an editorial React monograph.',
    context:
      'Designed as a living showcase for completed machine learning, cloud engineering, and biomedical software projects.',
    approach:
      'Originally built in HTML and Bootstrap with category filtering, analytics, and messaging workflows, and now refactored into an accessible editorial single-page site with structured case studies.',
    tools: ['TypeScript', 'React', 'Tailwind CSS', 'HTML', 'Web Analytics'],
    repoUrl: GITHUB_URL,
    repoLabel: 'View on GitHub',
  },
]

export const capabilities: readonly Capability[] = [
  {
    id: '01',
    title: 'Data Science',
    description:
      'Machine learning algorithm development and deployment spanning auditory and visual classification, time-series forecasting, and natural language processing.',
  },
  {
    id: '02',
    title: 'Exploratory Data Analysis',
    description:
      'Statistical exploration, diagnostics, and data cleaning for machine learning pipelines, data engineering workflows, and executive reporting.',
  },
  {
    id: '03',
    title: 'Dashboarding',
    description:
      'Translating complex data into clear interfaces across custom apps (Streamlit, Dash Plotly), open-source platforms (Metabase, Redash, Dataiku), and BI tools (Power BI, Tableau).',
  },
  {
    id: '04',
    title: 'Prototyping',
    description:
      'Rapid end-to-end development of Android applications and web products—spanning front-end and back-end—to test technical concepts with real users.',
  },
  {
    id: '05',
    title: 'Data Engineering',
    description:
      'Architecting dependable data stacks—especially around open-source frameworks—covering remote servers, APIs, and self-hosted or managed ETLs.',
  },
  {
    id: '06',
    title: 'Web Analytics',
    description:
      'Designing and deploying measurement architectures and cookie consent setups across tag management and consent management platforms.',
  },
]

export const credentials: readonly Credential[] = [
  {
    title: 'MLOps',
    institution: 'Blent.AI',
    kind: 'Specialized training',
    url: 'https://blent.ai/',
  },
  {
    title: 'Product Owner',
    institution: 'Hymaia',
    kind: 'Applied certification',
    url: 'https://www.hymaia.com/',
  },
  {
    title: 'Data Scientist',
    institution: 'OpenClassrooms / CentraleSupélec',
    kind: 'Specialized certification',
    url: 'https://openclassrooms.com/fr/paths/164-data-scientist',
  },
  {
    title: 'Full-Stack Data Scientist',
    institution: 'Vivadata / Artefact School of Data',
    kind: 'Applied program',
    url: 'https://www.artefact.com/about-us/',
  },
  {
    title: 'MSc in Managerial & Financial Economics',
    institution: 'HEC Paris',
    kind: 'Business master',
    url: 'https://www.hec.edu/en/master-s-programs/specialized-masters/msc-managerial-and-financial-economics',
  },
  {
    title: 'MSc in Biomedical Engineering',
    institution: 'Imperial College London',
    kind: 'Engineering master',
    url: 'https://www.imperial.ac.uk/bioengineering/',
  },
]

export const socialLinks: readonly SocialLink[] = [
  { name: 'GitHub', handle: 'NMRoux', url: GITHUB_URL },
  { name: 'LinkedIn', handle: 'nicolas-m-a-roux', url: 'https://www.linkedin.com/in/nicolas-m-a-roux' },
]

export const skills: readonly string[] = [
  'Python',
  'R',
  'SQL',
  'TypeScript',
  'Rust',
  'C++',
  'Java',
  'Machine Learning',
  'MLOps',
  'Computer Vision',
  'NLP',
  'Product Ownership',
  'GCP & AWS',
  'Docker',
  'Data Engineering',
]

export const profile = {
  name: 'Nicolas Roux',
  role: 'Full-Stack Data Scientist',
  tagline: 'Developing algorithms to explore, visualize, and predict data.',
  heroIntro:
    'I’m Nicolas Roux, a full-stack data scientist bridging applied machine learning, MLOps, product ownership, and biomedical engineering.',
  highlights: [
    'Full-Stack Data Scientist & MLOps',
    'MSc Managerial & Financial Economics · HEC Paris',
    'MSc Biomedical Engineering · Imperial College London',
  ],
  bioPrimary:
    'With dual degrees in business and engineering and experience across both industry and consulting, I focus on technical challenges with clear business impact. My programming roots began with a neurorehabilitation robot in C++, an Android app for DNA and RNA alignment in Java, and memristor network simulations in MATLAB—expanding into financial trading strategies in R and end-to-end data science applications in Python and Google Cloud Platform.',
  bioSecondary:
    'Drawing from my biomedical background, I have a particular interest in medical applications such as facilitating diagnosis and patient monitoring, while remaining curious about new applications of machine learning, MLOps, and open-source data engineering.',
  linkedinUrl: 'https://www.linkedin.com/in/nicolas-m-a-roux',
} as const
