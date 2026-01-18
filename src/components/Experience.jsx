import React from 'react';
import { motion } from 'framer-motion';
import './Experience.css';

const experienceData = [
    {
        id: 1,
        company: 'Decos Software Development Pvt. Ltd.',
        role: 'Software Engineer',
        period: 'Jan 2026 - present',
        location: 'Pune, Maharashtra',
        type: 'Full-time',
        description: [
            'Developed a custom RBAC system using ASP.NET Core & Entity Framework Core.',
            'Built a real-time Angular admin UI to manage users, roles, and permissions.',
            'Engineered secure REST APIs with JWT authentication.',
            'Automated deployments with Azure DevOps CI/CD, reducing release cycles by 30%.',
            'Improved scalability and performance in .NET + Angular applications.'
        ]
    },
    {
        id: 2,
        company: 'Decos Software Development Pvt. Ltd.',
        role: 'Assoc. Software Engineer',
        period: 'Aug 2023 – Dec 2025',
        location: 'Pune, Maharashtra',
        type: 'Full-time',
        description: [
            'Built a Generative AI-powered wiki assistant using Azure OpenAI.',
            'Integrated Azure OpenAI with internal systems and custom UIs.',
            'Developed a custom insights dashboard by integrating Azure DevOps API.',
            'Contributed to modular components with .NET Core and Angular.',
            'Supported backend optimization, debugging, and unit testing.'
        ]
    },
];

const Experience = () => {
    return (
        <section id="experience" className="section experience-section">
            <div className="container">
                <motion.h2
                    className="section-title gradient-text"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Work Experience
                </motion.h2>
                <div className="timeline">
                    {experienceData.map((exp, index) => (
                        <motion.div
                            key={exp.id}
                            className="timeline-item"
                            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                        >
                            <div className="timeline-content glass">
                                <div className="timeline-header">
                                    <span className="date">{exp.period} <span className={`company-status ${exp.period.includes('Present') ? 'active' : ''}`}></span></span>
                                    <span className={`experience-badge ${exp.type.toLowerCase().replace(' ', '-')} ${exp.period.includes('Present') ? 'active' : ''}`}>
                                        {exp.type}
                                    </span>
                                </div>
                                <h3>{exp.role}</h3>
                                <div className="company-wrapper">
                                    <h4>{exp.company}</h4>
                                </div>
                                <p className="location">{exp.location}</p>
                                <ul className="description-list">
                                    {exp.description.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
