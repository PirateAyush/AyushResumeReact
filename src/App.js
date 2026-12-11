import React, { useState, useEffect } from 'react';
import profileImage from './images/profile.jpeg';
import { Github, Linkedin, Mail, Phone } from "lucide-react";

const LINKEDIN_URL = 'https://www.linkedin.com/in/ayush-more-dev';
const GITHUB_URL = 'https://github.com/PirateAyush';

// Full class names so Tailwind keeps them in the production build
const CHIP_COLORS = {
  blue: 'bg-blue-50 text-blue-700 hover:bg-blue-600',
  green: 'bg-green-50 text-green-700 hover:bg-green-600',
  purple: 'bg-purple-50 text-purple-700 hover:bg-purple-600',
  orange: 'bg-orange-50 text-orange-700 hover:bg-orange-600',
  teal: 'bg-teal-50 text-teal-700 hover:bg-teal-600',
  indigo: 'bg-indigo-50 text-indigo-700 hover:bg-indigo-600',
};

const BACKEND_CHIP_COLORS = {
  green: 'bg-green-100 text-green-700 hover:bg-green-600 hover:text-white',
  purple: 'bg-purple-100 text-purple-700 hover:bg-purple-600 hover:text-white',
  orange: 'bg-orange-100 text-orange-700 hover:bg-orange-600 hover:text-white',
};

const useTypewriter = (texts, speed = 100, deleteSpeed = 50, pauseDuration = 2000) => {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentText = texts[textIndex];
    
    const timer = setTimeout(() => {
      if (!isDeleting && charIndex < currentText.length) {
        setDisplayText(currentText.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      } else if (isDeleting && charIndex > 0) {
        setDisplayText(currentText.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      } else if (!isDeleting && charIndex === currentText.length) {
        setTimeout(() => setIsDeleting(true), pauseDuration);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setTextIndex((textIndex + 1) % texts.length);
      }
    }, isDeleting ? deleteSpeed : speed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, textIndex, texts, speed, deleteSpeed, pauseDuration]);

  return displayText;
};

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const typedText = useTypewriter([
    'Software Engineer at Medify Nexus',
    'Backend Engineer · PHP & Laravel',
    'Payments, Refunds & Reconciliation',
    'HealthTech & FinTech Systems on AWS'
  ], 50, 35, 1500);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg py-3' : 'bg-white/95 backdrop-blur-sm shadow-sm py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center">
            <h1 className={`font-bold text-gray-900 transition-all duration-300 ${
              scrolled ? 'text-xl' : 'text-2xl'
            }`}>
              Ayush More
            </h1>
            
            <ul className="hidden md:flex items-center space-x-8">
              {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase()}`} 
                    className={`font-medium transition-all duration-300 relative group ${
                      activeSection === item.toLowerCase()
                        ? 'text-blue-600'
                        : 'text-gray-700 hover:text-blue-600'
                    }`}
                  >
                    {item}
                    <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 transform origin-left transition-transform duration-300 ${
                      activeSection === item.toLowerCase() ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}></span>
                  </a>
                </li>
              ))}
              <li>
                <a 
                  href="#contact" 
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition transform hover:scale-105 hover:shadow-lg"
                >
                  Hire Me
                </a>
              </li>
            </ul>

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-700 focus:outline-none"
            >
              <div className="w-6 h-5 relative flex flex-col justify-between">
                <span className={`w-full h-0.5 bg-gray-700 transform transition-all duration-300 ${
                  isMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}></span>
                <span className={`w-full h-0.5 bg-gray-700 transition-all duration-300 ${
                  isMenuOpen ? 'opacity-0' : 'opacity-100'
                }`}></span>
                <span className={`w-full h-0.5 bg-gray-700 transform transition-all duration-300 ${
                  isMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}></span>
              </div>
            </button>
          </div>

          {isMenuOpen && (
            <ul className="md:hidden mt-4 space-y-2 bg-gray-50 rounded-lg p-4">
              {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase()}`} 
                    className="block text-gray-700 hover:text-blue-600 py-2 hover:translate-x-2 transition-all"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-blue-600 font-semibold mb-4">Hello, I'm</p>
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Ayush More
              </h2>
              
              <div className="text-2xl text-gray-600 mb-6 h-20 flex items-center">
                <span className="inline-block">{typedText}</span>
                <span className="inline-block w-0.5 h-8 bg-blue-600 ml-1 animate-pulse"></span>
              </div>
              
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Backend Software Engineer with 3+ years building production systems in PHP
                (Laravel/Lumen) and MySQL across FinTech and HealthTech. Specialised in payment
                systems: 5+ gateways with idempotent webhook processing, plus automated refunds,
                settlements and reconciliation.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <a 
                  href="#projects" 
                  className="group px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105 hover:shadow-xl relative overflow-hidden"
                >
                  <span className="relative z-10">View Projects</span>
                </a>
                
                <a 
                  href="#contact" 
                  className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-all transform hover:scale-105"
                >
                  Contact Me
                </a>
                
                {/* Download Resume Button */}
                <a 
                  href="/Resume-Ayush-More.pdf" 
                  download="Ayush_More_Resume.pdf"
                  className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all transform hover:scale-105 hover:shadow-xl relative overflow-hidden flex items-center gap-2"
                >
                  <span className="relative z-10">Download Resume</span>
                  <svg 
                    className="w-5 h-5 relative z-10 group-hover:translate-y-1 transition-transform" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </a>
              </div>

                <div className="flex gap-4 mt-8">
                  {[
                    { href: LINKEDIN_URL, icon: <Linkedin size={20} />, label: 'LinkedIn' },
                    { href: GITHUB_URL, icon: <Github size={20} />, label: 'GitHub' },
                    { href: 'mailto:ayushmorebb@gmail.com', icon: <Mail size={20} />, label: 'Email' },
                    { href: 'tel:+919324843109', icon: <Phone size={20} />, label: 'Phone' }
                  ].map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target={social.href.includes('http') ? '_blank' : undefined}
                      rel={social.href.includes('http') ? 'noopener noreferrer' : undefined}
                      className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-700 hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 hover:rotate-12"
                      title={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
            </div>
            
            <div className="flex justify-center">
              <div className="relative group">
                <div className="w-80 h-80 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl overflow-hidden shadow-xl transform transition-all duration-500 group-hover:scale-105 group-hover:rotate-3">
                  <img 
                    src={profileImage} 
                    alt="Ayush More" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = '<span class="flex items-center justify-center h-full text-gray-500 text-lg">Ayush More</span>';
                    }}
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-yellow-400 rounded-2xl transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-12"></div>
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-blue-600 rounded-2xl transform transition-all duration-500 group-hover:scale-110 group-hover:-rotate-12"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IMPROVED STATS SECTION */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-50 to-indigo-50" id="stats">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Impact & Achievements
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Measurable results from payment, compliance and automation systems across FinTech and HealthTech
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: '💳',
                number: '5+',
                label: 'Payment Gateways',
                description: 'Razorpay, Stripe, Cashfree, Easebuzz and Checkout.com integrated with idempotent webhook processing, so every payment and refund is processed exactly once',
                color: 'bg-blue-50 border-blue-200 hover:border-blue-400'
              },
              {
                icon: '🩺',
                number: '10M+',
                label: 'Records Checked',
                description: '10-rule compliance Flag Engine checking healthcare providers against NPPES/CMS/OIG records, running on asynchronous Laravel queue workers',
                color: 'bg-purple-50 border-purple-200 hover:border-purple-400'
              },
              {
                icon: '⚡',
                number: '10+ Hours',
                label: 'Saved Daily',
                description: 'Automated settlement completion and receipt generation using gateway and banking APIs to fetch UTRs, saving ~2 hours per operations team member every day',
                color: 'bg-orange-50 border-orange-200 hover:border-orange-400'
              },
              {
                icon: '💰',
                number: '₹7 Crore',
                label: 'Credits Reallocated',
                description: 'Automated reallocation of unused Care Points from marketing campaigns into a central pool, ensuring full utilisation and accurate financial reconciliation',
                color: 'bg-green-50 border-green-200 hover:border-green-400'
              }
            ].map((stat, index) => (
              <div 
                key={index}
                className={`group relative ${stat.color} border-2 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-2`}
              >
                <div className="text-5xl mb-4">{stat.icon}</div>
                
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {stat.label}
                </h3>
                
                <p className="text-sm text-gray-600 leading-relaxed">
                  {stat.description}
                </p>

                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>

          {/* Timeline */}
          <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Professional Timeline
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🚀</span>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Jun 2023</h4>
                <p className="text-gray-600 text-sm">Joined ImpactGuru: payments, refunds, settlements and automation</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💡</span>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Jan 2026</h4>
                <p className="text-gray-600 text-sm">Joined Medify Nexus: healthcare platforms, compliance and payments on AWS</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🎓</span>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">2026</h4>
                <p className="text-gray-600 text-sm">Completed MSc Computer Science while working full-time</p>
              </div>
            </div>
          </div>

          {/* Key Skills */}
          <div className="mt-12 grid md:grid-cols-4 gap-4">
            {[
              { label: 'Payment Systems', icon: '💳' },
              { label: 'Idempotent Webhooks', icon: '🔔' },
              { label: 'Laravel Queues & Jobs', icon: '⚙️' },
              { label: 'AWS (EC2, RDS, S3, SES)', icon: '☁️' }
            ].map((skill, index) => (
              <div 
                key={index}
                className="bg-white border-2 border-gray-200 rounded-xl p-4 text-center hover:border-blue-400 hover:shadow-md transition-all"
              >
                <div className="text-3xl mb-2">{skill.icon}</div>
                <p className="font-semibold text-gray-800 text-sm">{skill.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-gray-900">
                Software Engineer & Problem Solver
              </h3>
              <p className="text-gray-600 leading-relaxed">
                I'm a Software Engineer at Medify Nexus, where I build healthcare products end-to-end:
                a US Sunshine Act compliance platform on AWS, payment integrations with idempotent
                webhooks, and a WooCommerce-to-Laravel 12 migration. Before that, I spent two and a half
                years at ImpactGuru building refunds, settlements and reconciliation across four payment gateways.
              </p>
              <p className="text-gray-600 leading-relaxed">
                I care about systems that stay correct under retries, duplicates and concurrency. I completed
                my MSc in Computer Science at HSNC University while working full-time, after a BSc with a
                CGPA of 9.41.
              </p>
              
              <div className="space-y-3 pt-4">
                {[
                  { label: 'Name', value: 'Ayush More' },
                  { label: 'Email', value: 'ayushmorebb@gmail.com' },
                  { label: 'Phone', value: '+91 9324843109' },
                  { label: 'Location', value: 'Mumbai, Maharashtra' }
                ].map((item, index) => (
                  <div 
                    key={index}
                    className="flex items-center group hover:translate-x-2 transition-transform"
                  >
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3 group-hover:scale-150 transition-transform"></span>
                    <span className="text-gray-700">
                      <strong>{item.label}:</strong> {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Education</h3>
              <div className="space-y-6">
                {[
                  { 
                    degree: 'MSc Computer Science', 
                    school: 'HSNC University, Mumbai', 
                    period: '2024 - 2026',
                    details: 'Completed while working full-time · DevOps, Machine Learning, Big Data, Cloud Computing',
                    color: 'border-blue-600'
                  },
                  { 
                    degree: 'BSc Computer Science', 
                    school: 'HSNC University, Mumbai', 
                    period: '2021 - 2024',
                    details: 'CGPA: 9.41',
                    color: 'border-gray-300'
                  },
                  { 
                    degree: 'HSC', 
                    school: 'Kishinchand Chellaram College, Mumbai', 
                    period: '2020 - 2021',
                    details: 'Percentage: 87.55%',
                    color: 'border-gray-300'
                  },
                  { 
                    degree: 'SSC', 
                    school: 'Balmohan Vidyamandir, Mumbai', 
                    period: '2018 - 2019',
                    details: 'Percentage: 90.80%',
                    color: 'border-gray-300'
                  }
                ].map((edu, index) => (
                  <div 
                    key={index}
                    className={`border-l-4 ${edu.color} pl-4 hover:pl-6 transition-all group cursor-pointer`}
                  >
                    <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {edu.degree}
                    </h4>
                    <p className="text-gray-600">{edu.school}</p>
                    <p className="text-sm text-gray-500 mb-2">{edu.period}</p>
                    <p className="text-sm text-blue-600 font-semibold">{edu.details}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Work Experience</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {[
              {
                role: 'Software Engineer I',
                company: 'Medify Nexus',
                period: 'Jan 2026 - Present',
                achievements: [
                  {
                    title: 'US Sunshine Act Compliance Platform',
                    desc: 'Architected and launched the platform end-to-end for a US client: provisioned AWS EC2, RDS (MySQL) and SES, and built the Laravel backend tracking sales-rep interactions with 25+ healthcare providers for federal reporting.'
                  },
                  {
                    title: 'Compliance Flag Engine',
                    desc: 'Built a 10-rule engine checking HCPs against 10M+ NPPES/CMS/OIG records, then moved evaluation to asynchronous Laravel queue workers (Supervisor) with approval hard-blocks and an env toggle for instant rollback.'
                  },
                  {
                    title: 'WooCommerce to Laravel 12 Migration',
                    desc: 'Planned and executing the migration into a unified Laravel 12 backend; wrote idempotent, dry-run-first Python ETL scripts for 1,200+ products, 8,000+ orders and 5,000+ customers (reconciled against source) and moved product media to AWS S3.'
                  },
                  {
                    title: 'MedifyHub',
                    desc: 'Built the backend for a white-labelled healthcare app shipped to the Play Store in 1 month, including Agora video consultations (token generation, session lifecycle) and an OpenAI-powered chatbot that automates order placement.'
                  },
                  {
                    title: 'Cashfree Payment Links',
                    desc: 'Integrated payment links with idempotent webhook verification for 1,000+ payments/month, deduplicating repeated events so each payment confirms its order exactly once.'
                  },
                  {
                    title: 'Referral Rewards Ledger',
                    desc: 'Designed a credit, debit and redemption ledger for 2,000+ users, with transactional writes and database-level constraints to keep balances consistent.'
                  }
                ]
              },
              {
                role: 'Software Engineer I',
                company: 'ImpactGuru',
                period: 'Jun 2023 - Jan 2026',
                achievements: [
                  {
                    title: 'Refund Workflows',
                    desc: 'Built idempotent, fault-tolerant refund workflows across Razorpay, Easebuzz, Stripe and Checkout.com, with webhook retries, event deduplication and automated reconciliation of 500+ failed/cancelled donations a month.'
                  },
                  {
                    title: 'Settlement Auto Completion & Receipt Generation',
                    desc: 'Automated settlement completion and receipt generation using gateway and banking APIs to fetch UTRs, saving ~2 hours of manual work daily per operations team member (10+ hours/day across the team).'
                  },
                  {
                    title: 'Care Points Pool Movement',
                    desc: 'Automated reallocation of INR 7 Cr in unused Care Points (donor platform credits) from marketing campaigns into a central pool, ensuring full utilisation and accurate financial reconciliation.'
                  },
                  {
                    title: 'Donor Policy Issuance Microservice',
                    desc: 'Automated policy issuance with Email, SMS and WhatsApp notifications via GupShup webhooks: 33,000+ policies issued and 1,300 opt-outs handled with no manual work.'
                  },
                  {
                    title: 'Hospital Bill OCR Pipelines',
                    desc: 'Built Python OCR pipelines extracting data from hospital bills into a Trust & Safety dashboard, automating bill reconciliation and outstanding-balance tracking.'
                  },
                  {
                    title: 'Centralised Export Microservice',
                    desc: 'Replaced 100+ daily email-based exports with a centralised export service, removing SMTP load and making reports reliably downloadable.'
                  }
                ]
              }
            ].map((job) => (
              <div
                key={job.company}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{job.role}</h3>
                    <p className="text-lg text-blue-600 font-semibold">{job.company}</p>
                    <p className="text-gray-600">Mumbai, Maharashtra</p>
                  </div>
                  <div className="text-gray-600 font-medium mt-2 md:mt-0 bg-blue-50 px-4 py-2 rounded-lg">
                    {job.period}
                  </div>
                </div>

                <div className="space-y-4">
                  {job.achievements.map((achievement, index) => (
                    <div
                      key={index}
                      className="flex items-start group hover:bg-blue-50 p-3 rounded-lg transition-all"
                    >
                      <span className="text-blue-600 mr-3 mt-1 flex-shrink-0 text-xl group-hover:scale-125 transition-transform">▹</span>
                      <p className="text-gray-700 leading-relaxed">
                        <strong className="group-hover:text-blue-600 transition-colors">{achievement.title}:</strong> {achievement.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'AI-Powered Interview Evaluator',
                desc: 'Full-stack app that analyses interview transcripts with NLP (Sentence-BERT) for semantic relevance, keyword matching and communication clarity, with automated candidate scoring, interviewer bias detection and an HR analytics dashboard.',
                gradient: 'from-orange-500 to-orange-600',
                chipColor: 'orange',
                frontend: ['React.js'],
                backend: ['Python', 'Flask', 'Sentence-BERT', 'Ollama', 'REST APIs']
              },
              {
                title: 'E-Commerce Platform',
                desc: 'Full-stack store with an MVC architecture, product catalogue, cart and order management, RESTful Laravel APIs, role-based authentication and authorisation, and AJAX-driven interactions.',
                gradient: 'from-blue-500 to-blue-600',
                chipColor: 'green',
                frontend: ['JavaScript', 'Bootstrap', 'AJAX'],
                backend: ['PHP', 'Laravel', 'MySQL']
              },
              {
                title: 'House Help Connect',
                desc: 'Service-discovery and booking platform built on Django REST framework, with ML-based helper recommendations from demand-pattern analysis.',
                gradient: 'from-purple-500 to-purple-600',
                chipColor: 'purple',
                frontend: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
                backend: ['Python', 'Django', 'MySQL', 'Scikit-learn']
              }
            ].map((project, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 group"
              >
                <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                  <span className="text-white/50 text-lg relative z-10">{project.title}</span>
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{project.desc}</p>
                  
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Frontend:</p>
                    <div className="flex flex-wrap gap-2">
                      {project.frontend.map((tech, i) => (
                        <span 
                          key={i} 
                          className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium hover:bg-blue-600 hover:text-white transition-all cursor-pointer transform hover:scale-110"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Backend:</p>
                    <div className="flex flex-wrap gap-2">
                      {project.backend.map((tech, i) => (
                        <span 
                          key={i} 
                          className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer transform hover:scale-110 ${BACKEND_CHIP_COLORS[project.chipColor]}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Technical Skills</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          {/* Main Skills Grid - 4 columns */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Languages',
                icon: '💻',
                skills: ['PHP', 'Python', 'SQL', 'JavaScript'],
                color: 'blue'
              },
              {
                title: 'Frameworks',
                icon: '🚀',
                skills: ['Laravel', 'Lumen', 'Django', 'Flask', 'React.js'],
                color: 'green'
              },
              {
                title: 'Databases',
                icon: '🗄️',
                skills: ['MySQL', 'MariaDB', 'Redis'],
                color: 'indigo'
              },
              {
                title: 'Cloud & DevOps',
                icon: '☁️',
                skills: ['AWS EC2', 'AWS RDS', 'AWS S3', 'AWS SES', 'Linux', 'Nginx', 'Supervisor', 'Git', 'Bitbucket'],
                color: 'orange'
              },
              {
                title: 'Backend',
                icon: '⚙️',
                skills: ['REST APIs', 'Queues & Jobs', 'Cron / Scheduler', 'Webhooks', 'Idempotency', 'Microservices', 'JWT & Middleware Auth'],
                color: 'purple'
              },
              {
                title: 'Integrations',
                icon: '🔗',
                skills: ['Razorpay', 'Stripe', 'Cashfree', 'Easebuzz', 'Checkout.com', 'GupShup', 'Agora', 'OpenAI API'],
                color: 'teal'
              },
              {
                title: 'Tools',
                icon: '🛠️',
                skills: ['PHPUnit', 'Postman', 'Jira', 'Hookdeck', 'GitHub Copilot', 'Claude Code'],
                color: 'blue'
              },
              {
                title: 'Domains',
                icon: '🏥',
                skills: ['FinTech', 'Payments', 'HealthTech', 'US Healthcare Compliance'],
                color: 'green'
              }
            ].map((category, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <span className="text-2xl mr-2 hover:scale-125 transition-transform inline-block">
                    {category.icon}
                  </span> 
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span 
                      key={skill} 
                      className={`px-3 py-1.5 ${CHIP_COLORS[category.color]} rounded-lg text-sm font-medium hover:text-white transition-all cursor-pointer transform hover:scale-110`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Financial & Business Operations */}
          <div className="mt-8 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 shadow-md hover:shadow-xl transition-all border-2 border-green-200">
            <div className="flex items-center mb-4">
              <span className="text-3xl mr-3">💰</span>
              <h3 className="text-xl font-bold text-gray-900">Financial & Business Operations</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {[
                'Payment Gateways',
                'Idempotent Webhooks',
                'Refunds',
                'Settlements',
                'Reconciliation',
                'UTR Processing',
                'Ledgers',
                'Financial Automation'
              ].map((concept) => (
                <span 
                  key={concept} 
                  className="px-4 py-2 bg-white text-green-700 rounded-lg font-medium hover:bg-green-600 hover:text-white transition-all cursor-pointer transform hover:scale-110 shadow-sm border border-green-200"
                >
                  {concept}
                </span>
              ))}
            </div>
          </div>

          {/* Methodologies & Concepts */}
          <div className="mt-6 bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all">
            <div className="flex items-center mb-4">
              <span className="text-3xl mr-3">📋</span>
              <h3 className="text-xl font-bold text-gray-900">Methodologies & Best Practices</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {[
                'Agile Methodology', 
                'OOP', 
                'RESTful APIs',
                'Database Optimization',
                'SOLID Principle',
                'Design Patterns',
                'Code Review'
              ].map((concept) => (
                <span 
                  key={concept} 
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-700 hover:text-white transition-all cursor-pointer transform hover:scale-110"
                >
                  {concept}
                </span>
              ))}
            </div>
          </div>

          {/* Domain Expertise */}
          <div className="mt-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 shadow-md hover:shadow-xl transition-all border-2 border-blue-200">
            <div className="flex items-center mb-4">
              <span className="text-3xl mr-3">🎯</span>
              <h3 className="text-xl font-bold text-gray-900">Domain Expertise</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  area: 'Healthcare Tech',
                  items: ['US Sunshine Act Compliance', 'Video Consultations', 'Hospital Bill Reconciliation']
                },
                {
                  area: 'FinTech',
                  items: ['Payment Gateways', 'Refunds & Settlements', 'Financial Reconciliation']
                },
                {
                  area: 'Automation',
                  items: ['Queue Workers', 'Email/SMS/WhatsApp', 'Scheduled Jobs']
                },
                {
                  area: 'Data Management',
                  items: ['ETL & Data Migration', 'OCR Pipelines', 'Report Exports']
                }
              ].map((domain, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-lg p-4 hover:shadow-md transition-all"
                >
                  <h4 className="font-bold text-blue-700 mb-2">{domain.area}</h4>
                  <div className="flex flex-wrap gap-2">
                    {domain.items.map((item) => (
                      <span 
                        key={item}
                        className="text-xs px-3 py-1 bg-blue-100 text-blue-700 rounded-full"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* Achievements */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Achievements</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '🏆', title: 'Blind Coding Competition', desc: 'First Prize - College Event', color: 'from-blue-50 to-blue-100' },
              { icon: '🤸', title: 'Kabaddi Champion', desc: 'State Level Player', color: 'from-green-50 to-green-100' },
              { icon: '🎤', title: 'Rapping Competition', desc: 'First Prize - Inter College', color: 'from-purple-50 to-purple-100' }
            ].map((achievement, index) => (
              <div 
                key={index}
                className={`bg-gradient-to-br ${achievement.color} rounded-xl p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 cursor-pointer group`}
              >
                <div className="text-5xl mb-4 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300 inline-block">
                  {achievement.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {achievement.title}
                </h3>
                <p className="text-gray-700">{achievement.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
            <p className="text-gray-600 text-lg mt-4">
              Let's connect! I'm always open to discussing new projects and opportunities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {[
              { icon: '📧', title: 'Email', value: 'ayushmorebb@gmail.com', href: 'mailto:ayushmorebb@gmail.com' },
              { icon: '📱', title: 'Phone', value: '+91 9324843109', href: 'tel:+919324843109' },
              { icon: '💼', title: 'LinkedIn', value: 'linkedin.com/in/ayush-more-dev', href: LINKEDIN_URL },
              { icon: '💻', title: 'GitHub', value: 'github.com/PirateAyush', href: GITHUB_URL }
            ].map((contact, index) => (
              <a 
                key={index}
                href={contact.href}
                target={contact.href.includes('http') ? '_blank' : undefined}
                rel={contact.href.includes('http') ? 'noopener noreferrer' : undefined}
                className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-2 group"
              >
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 group-hover:bg-blue-600 transition-colors">
                    <span className="text-xl group-hover:scale-125 transition-transform inline-block">
                      {contact.icon}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                      {contact.title}
                    </h4>
                    <p className="text-gray-600 text-sm">{contact.value}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="text-center">
            <p className="text-gray-600 mb-4">📍 Based in Mumbai, Maharashtra</p>
            <a 
              href="mailto:ayushmorebb@gmail.com"
              className="inline-block px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl font-semibold transform hover:scale-105"
            >
              Send Me an Email
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 mb-4">© {new Date().getFullYear()} Ayush More. All rights reserved.</p>
          <div className="flex justify-center gap-6">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-all transform hover:scale-110"
            >
              GitHub
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-all transform hover:scale-110"
            >
              LinkedIn
            </a>
            <a 
              href="mailto:ayushmorebb@gmail.com"
              className="text-gray-400 hover:text-white transition-all transform hover:scale-110"
            >
              Email
            </a>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {scrolled && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 w-12 h-12 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-all transform hover:scale-110 z-50 flex items-center justify-center"
          aria-label="Scroll to top"
        >
          ↑
        </button>
      )}
    </div>
  );
}

export default App;
