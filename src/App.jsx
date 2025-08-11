import React, { useState, useEffect, useRef } from 'react';
import { ChevronsDown, Mail, Linkedin, Github, X, Download, Menu, BookOpen } from 'lucide-react';

// --- Mock Data from Resume ---
const portfolioData = {
    name: "Manish Valeti",
    title: "Engineering Intelligent Software",
    summary: "A full-stack software engineer and AI specialist building robust applications powered by predictive modeling and data-driven insights.",
    contact: {
        email: "manishvaleti@gmail.com",
        linkedin: "https://www.linkedin.com/in/manish-valeti",
        github: "https://github.com/manishvaleti",
        resumeUrl: "Manish_Valeti_Resume-3.pdf" // Placeholder for actual resume file
    },
    education: [
        {
            university: "University of Georgia",
            degree: "Master of Computer Science",
            date: "Aug 2023 - May 2025",
            gpa: "3.87/4.0",
            logoUrl: "https://brand.uga.edu/wp-content/uploads/UGA_logo_ShieldGA_FC_MARCM-768x611.png"
        },
        {
            university: "SRM University AP",
            degree: "Bachelor of Technology, Computer Science",
            date: "Jul 2019 - Jun 2023",
            gpa: "9.06/10",
            logoUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5BJsP2TlHoCIl--yUpoV0qlTZv5-yeZr4Iw&s"
        }
    ],
    skills: [
        { name: "Python", category: "Languages", projects: ["Movie Tickets", "Facial Recognition", "Emotion Recognition"] },
        { name: "SQL", category: "Languages", projects: ["Movie Tickets"] },
        { name: "Java", category: "Languages", projects: [] },
        { name: "C++", category: "Languages", projects: [] },
        { name: "JavaScript", category: "Languages", projects: ["Movie Tickets"] },
        { name: "GoLang", category: "Languages", projects: [] },
        { name: "C", category: "Languages", projects: [] },
        { name: "TensorFlow", category: "Frameworks & Libraries", projects: ["Facial Recognition", "Emotion Recognition"] },
        { name: "Scikit-Learn", category: "Frameworks & Libraries", projects: ["Movie Tickets", "Facial Recognition"] },
        { name: "Pandas", category: "Frameworks & Libraries", projects: ["Movie Tickets", "Emotion Recognition"] },
        { name: "Keras", category: "Frameworks & Libraries", projects: ["Emotion Recognition"] },
        { name: "Django", category: "Frameworks & Libraries", projects: ["Movie Tickets"] },
        { name: "React", category: "Frameworks & Libraries", projects: ["Movie Tickets"] },
        { name: "MySQL", category: "Databases & Tools", projects: ["Movie Tickets"] },
        { name: "SQLite", category: "Databases & Tools", projects: [] },
        { name: "Git", category: "Databases & Tools", projects: ["Movie Tickets", "Facial Recognition", "Emotion Recognition"] },
        { name: "Tableau", category: "Databases & Tools", projects: ["Movie Tickets"] },
        { name: "AWS", category: "Databases & Tools", projects: [] },
        { name: "Machine Learning", category: "Concepts", projects: ["Movie Tickets", "Facial Recognition", "Emotion Recognition"] },
        { name: "Statistical Analysis", category: "Concepts", projects: ["Facial Recognition"] },
        { name: "Time-Series Forecasting", category: "Concepts", projects: ["Movie Tickets"] },
        { name: "Data Visualization", category: "Concepts", projects: ["Movie Tickets", "Facial Recognition", "Emotion Recognition"] },
    ],
    experience: [
        {
            role: "AI Research Intern",
            company: "SRM University AP",
            date: "Jan 2022 - Jun 2023",
            description: [
                "Developed CNN-based emotion detection model using Python and TensorFlow, achieving 87% accuracy for virtual meeting analytics."
            ]
        },
        {
            role: "Intern",
            company: "Andhra Pradesh State Skill Development Corporation",
            date: "May 2021 - Jul 2021",
            description: [
                "Optimized facial recognition models, improving accuracy by 22% in low-light conditions via statistical analysis.",
                "Built Django/SQLite-based hotel management system, optimizing data pipelines to reduce query time by 20%."
            ]
        }
    ],
    projects: [
        {
            id: "Movie Tickets",
            title: "Movie Tickets Management Application",
            date: "Jan 2024 - Apr 2024",
            description: "A full-stack application for managing movie ticket bookings with demand forecasting.",
            tech: ["React", "Django", "MySQL", "Pandas", "Scikit-Learn", "Tableau"],
            details: [
                "Developed a full-stack React and Django application with MySQL, implementing time-series forecasting models using Pandas and Scikit-Learn to predict ticket demand with 90% accuracy.",
                "Created interactive Tableau dashboards to visualize booking trends and revenue forecasts, enabling data-driven decisions for stakeholders.",
                "Optimized database queries with SQL, reducing response time by 40% for real-time booking updates."
            ],
            github: "https://github.com/manishvaleti",
            liveDemo: null,
            thumbnail: "https://placehold.co/400x300/0f172a/14b8a6?text=Movie+App",
            visual: "https://placehold.co/1200x675/0a192f/14b8a6?text=Tableau+Dashboard+Viz"
        },
        {
            id: "Facial Recognition",
            title: "Facial Recognition in Unconstrained Environments",
            date: "Jan 2023 - Jun 2023",
            description: "A project focused on achieving high-accuracy facial recognition under diverse conditions.",
            tech: ["Python", "TensorFlow", "Scikit-Learn"],
            details: [
                "Conducted comparative analysis of CNN models (VGG19, ResNet50, Efficient Net) using TensorFlow, achieving 92% accuracy in diverse lighting and background conditions.",
                "Applied data augmentation and statistical preprocessing with Scikit-Learn, improving model robustness by 15%.",
                "Visualized model performance metrics using Seaborn, presenting findings to academic stakeholders for validation."
            ],
            github: "https://github.com/manishvaleti",
            liveDemo: null,
            thumbnail: "https://placehold.co/400x300/0f172a/14b8a6?text=Facial+Rec",
            visual: "https://placehold.co/1200x675/0a192f/14b8a6?text=Model+Performance+Metrics"
        },
        {
            id: "Emotion Recognition",
            title: "Emotion Recognition for Virtual Meetings",
            date: "Mar 2022 - May 2022",
            description: "A real-time system to detect emotions in virtual meeting environments.",
            tech: ["Python", "Keras", "TensorFlow", "Pandas"],
            details: [
                "Developed a real-time emotion detection system with Keras and TensorFlow, achieving 85% accuracy in low-light conditions for virtual meeting platforms.",
                "Performed exploratory data analysis with Pandas to preprocess datasets, enhancing model performance across diverse user scenarios."
            ],
            github: "https://github.com/manishvaleti",
            liveDemo: null,
            thumbnail: "https://placehold.co/400x300/0f172a/14b8a6?text=Emotion+AI",
            visual: "https://placehold.co/1200x675/0a192f/14b8a6?text=Real-time+Emotion+Detection"
        }
    ]
};

// --- Helper Components ---

const SectionHeader = ({ title, number }) => (
    <div className="flex items-center gap-4 mb-8 md:mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-200 whitespace-nowrap">
            <span className="text-teal-400 font-mono mr-2">0{number}.</span>
            {title}
        </h2>
        <div className="w-full h-[1px] bg-slate-700"></div>
    </div>
);

const Typewriter = ({ text, speed = 50 }) => {
    const [displayText, setDisplayText] = useState('');

    useEffect(() => {
        let i = 0;
        const typingInterval = setInterval(() => {
            if (i < text.length) {
                setDisplayText(text.substring(0, i + 1));
                i++;
            } else {
                clearInterval(typingInterval);
            }
        }, speed);

        return () => clearInterval(typingInterval);
    }, [text, speed]);

    return <span>{displayText}</span>;
};


// --- Main Sections ---

const Hero = ({ data, onScrollClick }) => (
    <section id="hero" className="min-h-screen flex flex-col justify-center items-start px-6 md:px-20 relative">
        <div className="absolute inset-0 bg-navy opacity-50"></div>
        <div className="relative z-10">
            <p className="text-teal-400 font-mono mb-4 text-lg">
                <Typewriter text="Hi, my name is" />
            </p>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-slate-200 mb-4">{data.name}.</h1>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-400 mb-8">{data.title}</h2>
            <p className="max-w-xl text-slate-400 mb-12">{data.summary}</p>
            <a href={`mailto:${data.contact.email}`} className="px-6 py-3 font-mono text-teal-400 border border-teal-400 rounded-md hover:bg-teal-400 hover:bg-opacity-10 transition-all duration-300">
                Get In Touch
            </a>
        </div>
        <button onClick={onScrollClick} className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce">
            <ChevronsDown className="w-8 h-8 text-teal-400" />
        </button>
    </section>
);

const About = ({ summary }) => (
    <section id="about" className="py-24 px-6 md:px-20 lg:px-40">
        <SectionHeader title="About Me" number={1} />
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
            <div className="md:col-span-3 text-slate-400 space-y-4">
                <p>
                    Hello! I'm Manish Valeti, a recent graduate with a Master of Computer Science from the University of Georgia. I am a software engineer who specializes in building intelligent, full-stack applications.
                </p>
                <p>
                    My approach combines robust software engineering with advanced machine learning. As a developer, I build seamless, end-to-end applications like the cinema ticket booking system I created using React and Django. In that project, I engineered the system for high performance by optimizing MySQL queries, which cut real-time booking response times by 40%.
                </p>
                <p>
                   As a machine learning specialist, I integrate predictive capabilities into these applications. For the booking system, I implemented a time-series model that forecasts ticket demand with 90% accuracy. My experience also includes developing computer vision models with up to 92% accuracy, demonstrating my ability to deliver on complex AI challenges. I am excited to apply my dual expertise in software engineering and AI to create innovative, data-driven solutions.
                </p>
            </div>
            <div className="md:col-span-2 flex justify-center items-center">
                <div className="w-64 h-64 rounded-lg bg-slate-800 border-2 border-teal-400 relative group">
                     <img src={`${import.meta.env.BASE_URL}image.jpeg`} alt="Manish Valeti" className="w-full h-full object-cover rounded-md transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2" />
                     <div className="absolute inset-0 border-2 border-teal-400 rounded-md transition-transform duration-300 group-hover:-translate-x-2 group-hover:translate-y-2"></div>
                </div>
            </div>
        </div>
    </section>
);

const Education = ({ education }) => (
    <section id="education" className="py-24 px-6 md:px-20 lg:px-40">
        <SectionHeader title="Education" number={2} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {education.map((edu, index) => (
                <div key={index} className="bg-slate-800/50 p-6 rounded-lg border border-slate-700/50 flex items-center gap-6">
                    <img 
                        src={edu.logoUrl} 
                        alt={`${edu.university} logo`} 
                        className="w-20 h-20 md:w-24 md:h-24 object-contain bg-white p-2 rounded-full"
                        onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/100x100/ffffff/0a192f?text=Logo'; }}
                    />
                    <div>
                        <h3 className="text-xl font-bold text-slate-200">{edu.university}</h3>
                        <p className="text-teal-400">{edu.degree}</p>
                        <p className="font-mono text-sm text-slate-500 mt-1">{edu.date}</p>
                        <p className="font-mono text-sm text-slate-500">GPA: {edu.gpa}</p>
                    </div>
                </div>
            ))}
        </div>
    </section>
);


const Skills = ({ skills, onSkillHover, onSkillLeave, hoveredSkill }) => {
    const categories = ["Languages", "Frameworks & Libraries", "Databases & Tools", "Concepts"];

    return (
        <section id="skills" className="py-24 px-6 md:px-20 lg:px-40">
            <SectionHeader title="My Toolkit" number={3} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {categories.map(category => (
                    <div key={category} className="bg-slate-800/50 p-6 rounded-lg border border-slate-700/50">
                        <h3 className="text-xl font-bold text-slate-200 mb-4">{category}</h3>
                        <ul className="space-y-2 font-mono text-sm">
                            {skills.filter(s => s.category === category).map(skill => (
                                <li 
                                    key={skill.name} 
                                    className={`flex items-center gap-2 transition-all duration-300 ${hoveredSkill === skill.name ? 'text-teal-400' : 'text-slate-400'} cursor-default`}
                                    onMouseEnter={() => onSkillHover(skill.name)}
                                    onMouseLeave={onSkillLeave}
                                >
                                    <span className="text-teal-400">▹</span>
                                    {skill.name}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
};

const Experience = ({ experience }) => {
    return (
        <section id="experience" className="py-24 px-6 md:px-20 lg:px-40">
            <SectionHeader title="Where I've Worked" number={4} />
            <div className="relative border-l-2 border-slate-700 pl-8 space-y-16">
                {experience.map((job, index) => (
                    <div key={index} className="relative">
                        <div className="absolute -left-[38px] top-1 w-4 h-4 bg-teal-400 rounded-full border-4 border-navy"></div>
                        <h3 className="text-xl font-bold text-slate-200">{job.role} <span className="text-teal-400">@ {job.company}</span></h3>
                        <p className="font-mono text-sm text-slate-500 mb-4">{job.date}</p>
                        <ul className="space-y-2 text-slate-400">
                            {job.description.map((item, i) => (
                                <li key={i} className="flex items-start gap-2">
                                    <span className="text-teal-400 mt-1">▹</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
};

const Projects = ({ projects, onProjectClick, hoveredSkill }) => {
    const getSkillProjects = (skillName) => {
        const skill = portfolioData.skills.find(s => s.name === skillName);
        return skill ? skill.projects : [];
    };

    const skillProjects = hoveredSkill ? getSkillProjects(hoveredSkill) : [];

    return (
        <section id="projects" className="py-24 px-6 md:px-20 lg:px-40">
            <SectionHeader title="Things I've Built" number={5} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map(project => (
                    <div 
                        key={project.id} 
                        onClick={() => onProjectClick(project)}
                        className={`bg-slate-800/50 rounded-lg overflow-hidden flex flex-col border border-slate-700/50 cursor-pointer group hover:-translate-y-2 transition-all duration-300
                        ${hoveredSkill && !skillProjects.includes(project.id) ? 'opacity-30' : 'opacity-100'}`}
                    >
                        {/* <div className="h-48 overflow-hidden">
                            <img src={project.thumbnail} alt={`${project.title} thumbnail`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                        </div> */}
                        <div className="p-6 flex flex-col flex-grow">
                            <div className="flex justify-between items-center mb-4">
                               <h3 className="text-xl font-bold text-slate-200 group-hover:text-teal-400 transition-colors">{project.title}</h3>
                                <div className="flex gap-2">
                                    {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="text-slate-400 hover:text-teal-400 transition-colors"><Github className="w-5 h-5"/></a>}
                                </div>
                            </div>
                            <p className="text-slate-400 text-sm mb-4 flex-grow">{project.description}</p>
                            <ul className="flex flex-wrap gap-2 font-mono text-xs text-slate-500 mt-auto">
                                {project.tech.map(t => <li key={t}>{t}</li>)}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

const Contact = ({ data }) => (
    <section id="contact" className="py-24 text-center px-6">
        <h2 className="text-teal-400 font-mono mb-2">06. What's Next?</h2>
        <h3 className="text-4xl md:text-5xl font-bold text-slate-200 mb-4">Get In Touch</h3>
        <p className="max-w-xl mx-auto text-slate-400 mb-8">
            I'm currently seeking new opportunities and am open to collaboration. Whether you have a question, a project idea, or just want to connect, my inbox is always open. I'll do my best to get back to you!
        </p>
        <a href={`mailto:${data.email}`} className="px-8 py-4 font-mono text-teal-400 border border-teal-400 rounded-md hover:bg-teal-400 hover:bg-opacity-10 transition-all duration-300">
            Say Hello
        </a>
    </section>
);

const Footer = ({ contact }) => (
    <footer className="px-6 py-8">
        <div className="flex justify-center items-center gap-6 mb-4 md:hidden">
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-teal-400 transition-colors"><Github className="w-6 h-6"/></a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-teal-400 transition-colors"><Linkedin className="w-6 h-6"/></a>
            <a href={`mailto:${contact.email}`} className="text-slate-400 hover:text-teal-400 transition-colors"><Mail className="w-6 h-6"/></a>
        </div>
        <p className="text-center font-mono text-xs text-slate-500">
            Designed & Built by Manish Valeti
        </p>
    </footer>
);

const ProjectModal = ({ project, onClose }) => {
    if (!project) return null;

    return (
        <div className="fixed inset-0 bg-navy bg-opacity-90 z-50 flex justify-center items-center p-4" onClick={onClose}>
            <div className="bg-slate-800 rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto p-8 relative border border-slate-700 animate-fade-in" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-teal-400 transition-colors">
                    <X className="w-8 h-8"/>
                </button>
                <h2 className="text-3xl font-bold text-slate-200 mb-2">{project.title}</h2>
                <p className="font-mono text-sm text-slate-500 mb-6">{project.date}</p>
                
                {/* <div className="mb-6">
                    <img src={project.visual} alt={project.title} className="w-full h-auto rounded-lg object-cover border border-slate-700"/>
                </div>

                <h3 className="text-xl font-bold text-teal-400 font-mono mb-4">// System Log</h3> */}
                <div className="text-slate-400 space-y-3 mb-6">
                    {project.details.map((detail, i) => (
                        <p key={i}>{detail}</p>
                    ))}
                </div>

                <h3 className="text-xl font-bold text-teal-400 font-mono mb-4">// Tech Stack</h3>
                <div className="flex flex-wrap gap-3 mb-8">
                    {project.tech.map(t => (
                        <span key={t} className="bg-slate-700 text-teal-400 px-3 py-1 rounded-full text-sm font-mono">{t}</span>
                    ))}
                </div>

                <div className="flex gap-4">
                    {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 font-mono text-teal-400 border border-teal-400 rounded-md hover:bg-teal-400 hover:bg-opacity-10 transition-all duration-300">
                        <Github className="w-5 h-5"/> View Source
                    </a>}
                    {project.liveDemo && <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 font-mono text-teal-400 border border-teal-400 rounded-md hover:bg-teal-400 hover:bg-opacity-10 transition-all duration-300">
                        Live Demo
                    </a>}
                </div>
            </div>
        </div>
    );
};

const App = () => {
    const [selectedProject, setSelectedProject] = useState(null);
    const [hoveredSkill, setHoveredSkill] = useState(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');

    const sections = ['hero', 'about', 'education', 'skills', 'experience', 'projects', 'contact'];
    const sectionRefs = useRef({});
    sections.forEach(section => {
        sectionRefs.current[section] = useRef(null);
    });

    const handleProjectClick = (project) => {
        setSelectedProject(project);
    };

    const handleCloseModal = () => {
        setSelectedProject(null);
    };

    const handleScrollClick = () => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleNavClick = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        setIsMenuOpen(false);
    }
    
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { rootMargin: "-50% 0px -50% 0px" }
        );

        Object.values(sectionRefs.current).forEach(ref => {
            if(ref.current) observer.observe(ref.current);
        });

        return () => observer.disconnect();
    }, []);


    return (
        <div className="bg-slate-900 font-sans text-slate-300">
            {/* Social Links Sidebars */}
            <div className="hidden md:flex flex-col items-center fixed bottom-0 left-10 z-20">
                <a href={portfolioData.contact.github} target="_blank" rel="noopener noreferrer" className="p-2 text-slate-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300"><Github className="w-6 h-6"/></a>
                <a href={portfolioData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 text-slate-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300"><Linkedin className="w-6 h-6"/></a>
                <a href={`mailto:${portfolioData.contact.email}`} className="p-2 text-slate-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300"><Mail className="w-6 h-6"/></a>
                <div className="w-[1px] h-24 bg-slate-400 mt-2"></div>
            </div>
            <div className="hidden md:flex flex-col items-center fixed bottom-0 right-10 z-20">
                <a href={`mailto:${portfolioData.contact.email}`} className="font-mono text-sm tracking-widest [writing-mode:vertical-rl] p-2 text-slate-400 hover:text-teal-400 hover:-translate-y-1 transition-all duration-300">
                    {portfolioData.contact.email}
                </a>
                <div className="w-[1px] h-24 bg-slate-400 mt-2"></div>
            </div>

            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-40 bg-slate-900/80 backdrop-blur-sm shadow-md transition-transform duration-300">
                <nav className="flex items-center justify-between p-4 px-6 md:px-10">
                    <a href="#hero" onClick={(e) => { e.preventDefault(); handleNavClick('hero'); }} className="text-teal-400 font-bold text-2xl font-mono z-50"><img src={`${import.meta.env.BASE_URL}logo.png`} alt="MV" className="h-10"/></a>
                    <div className="hidden md:flex items-center gap-6 font-mono text-sm">
                        {sections.slice(1).map((section, i) => (
                             <a key={section} href={`#${section}`} onClick={(e) => { e.preventDefault(); handleNavClick(section); }} className={`capitalize transition-colors ${activeSection === section ? 'text-teal-400' : 'text-slate-300 hover:text-teal-400'}`}>
                                <span className="text-teal-400 mr-1">0{i+1}.</span>{section}
                            </a>
                        ))}
                        <a href="https://drive.google.com/file/d/1mZxcmafJiEsNxmhTI9ba1Co8TdZsUPDT/view?usp=share_link" target="_blank" rel="noopener noreferrer" className="px-4 py-2 font-mono text-teal-400 border border-teal-400 rounded-md hover:bg-teal-400 hover:bg-opacity-10 transition-all duration-300">
                            Resume
                        </a>
                    </div>
                    <div className="md:hidden z-50">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <X className="w-8 h-8 text-teal-400"/> : <Menu className="w-8 h-8 text-teal-400"/>}
                        </button>
                    </div>
                </nav>
                {/* Mobile Menu */}
                <div className={`fixed top-0 right-0 h-screen w-3/4 bg-slate-800 transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden flex flex-col items-center justify-center z-40`}>
                     <nav className="flex flex-col items-center gap-8 font-mono text-lg">
                        {sections.slice(1).map((section, i) => (
                             <a key={section} href={`#${section}`} onClick={(e) => { e.preventDefault(); handleNavClick(section); }} className="capitalize text-slate-300 hover:text-teal-400">
                                <span className="text-teal-400 mr-1">0{i+1}.</span>{section}
                            </a>
                        ))}
                        <a href={portfolioData.contact.resumeUrl} target="_blank" rel="noopener noreferrer" className="mt-8 px-6 py-3 font-mono text-teal-400 border border-teal-400 rounded-md hover:bg-teal-400 hover:bg-opacity-10 transition-all duration-300">
                            Resume
                        </a>
                    </nav>
                </div>
            </header>

            <main>
                <div ref={el => sectionRefs.current.hero = el}><Hero data={portfolioData} onScrollClick={handleScrollClick} /></div>
                <div ref={el => sectionRefs.current.about = el}><About summary={portfolioData.summary} /></div>
                <div ref={el => sectionRefs.current.education = el}><Education education={portfolioData.education} /></div>
                <div ref={el => sectionRefs.current.skills = el}><Skills skills={portfolioData.skills} onSkillHover={setHoveredSkill} onSkillLeave={() => setHoveredSkill(null)} hoveredSkill={hoveredSkill} /></div>
                <div ref={el => sectionRefs.current.experience = el}><Experience experience={portfolioData.experience} /></div>
                <div ref={el => sectionRefs.current.projects = el}><Projects projects={portfolioData.projects} onProjectClick={handleProjectClick} hoveredSkill={hoveredSkill} /></div>
                <div ref={el => sectionRefs.current.contact = el}><Contact data={portfolioData.contact} /></div>
            </main>

            <Footer contact={portfolioData.contact} />

            <ProjectModal project={selectedProject} onClose={handleCloseModal} />
        </div>
    );
};

export default App;
