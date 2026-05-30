import React, { createContext, useContext, useState, useEffect } from 'react'

const PortfolioContext = createContext()

const DEFAULT_PORTFOLIO_DATA = {
  profile: {
    name: 'RISHABH BISHT',
    tagline: 'FULL-STACK\nDEVELOPER &\nPROBLEM SOLVER',
    description: 'BCA GRADUATE FROM GRAPHIC ERA UNIVERSITY BUILDING REAL-WORLD APPLICATIONS WITH MODERN TECH',
    bioLabel: 'ABOUT ME',
    bioHeadline: 'CODE. CREATE. CONQUER.',
    bioParagraph1: "HEY, I'M RISHABH BISHT — A FULL-STACK DEVELOPER AND BCA GRADUATE FROM GRAPHIC ERA UNIVERSITY, DEHRADUN. I'M PASSIONATE ABOUT BUILDING REAL-WORLD APPLICATIONS THAT SOLVE PROBLEMS AND DELIVER EXCEPTIONAL USER EXPERIENCES.",
    bioParagraph2: "FROM ERP SYSTEMS TO MUSIC STREAMING APPS TO VOCABULARY TRAINERS — I LOVE TURNING IDEAS INTO POLISHED, FUNCTIONAL PRODUCTS. MY STACK SPANS C, C++, JAVA, JAVASCRIPT, NODE.JS, AND MONGODB, AND I'M ALWAYS HUNGRY TO LEARN MORE.",
    portrait: '/images/rishabh-portrait.png',
    videoUrl: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260517_222138_3e3205be-3364-417b-a64a-bfe087acbec4.mp4',
    cloudinaryCloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || '',
    cloudinaryUploadPreset: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || '',
  },
  stats: [
    { number: '3', label: 'Projects\nBuilt' },
    { number: '8', label: 'Tech\nStacks' },
    { number: '4', label: 'Certified\nCourses' }
  ],
  aboutStats: [
    { value: 'GRAD', label: 'STATUS' },
    { value: 'BCA', label: 'DEGREE' },
    { value: '3', label: 'PROJECTS' }
  ],
  skills: [
    {
      category: 'TECHNICAL',
      skills: [
        { iconName: 'FileCode', name: 'C / C++', desc: 'STRONG FOUNDATION IN DATA STRUCTURES, ALGORITHMS, AND SYSTEMS PROGRAMMING' },
        { iconName: 'Code', name: 'JAVA', desc: 'OBJECT-ORIENTED PROGRAMMING AND APPLICATION DEVELOPMENT' },
        { iconName: 'Globe', name: 'JAVASCRIPT', desc: 'FULL-STACK DEVELOPMENT WITH MODERN ES6+ FEATURES AND FRAMEWORKS' },
        { iconName: 'FileCode', name: 'HTML / CSS', desc: 'SEMANTIC MARKUP, RESPONSIVE DESIGN, AND MODERN CSS TECHNIQUES' },
        { iconName: 'Server', name: 'NODE.JS', desc: 'SERVER-SIDE DEVELOPMENT, REST APIS, AND BACKEND ARCHITECTURE' },
        { iconName: 'Database', name: 'MONGODB / SQL', desc: 'DATABASE DESIGN, QUERIES, AGGREGATION PIPELINES, AND DATA MODELING' }
      ]
    },
    {
      category: 'FUNCTIONAL',
      skills: [
        { iconName: 'Brain', name: 'PROBLEM SOLVING', desc: 'BREAKING DOWN COMPLEX CHALLENGES INTO EFFICIENT, SCALABLE SOLUTIONS' },
        { iconName: 'Search', name: 'ANALYTICAL THINKING', desc: 'DATA-DRIVEN DECISION MAKING AND LOGICAL APPROACH TO DEBUGGING' },
        { iconName: 'MessageSquare', name: 'COMMUNICATION', desc: 'CLEAR DOCUMENTATION, TEAM COLLABORATION, AND TECHNICAL WRITING' },
        { iconName: 'Users', name: 'TEAMWORK', desc: 'COLLABORATIVE DEVELOPMENT, CODE REVIEWS, AND SHARED OWNERSHIP' },
        { iconName: 'Clock', name: 'TIME MANAGEMENT', desc: 'BALANCING ACADEMICS, PROJECTS, AND CONTINUOUS LEARNING EFFICIENTLY' }
      ]
    }
  ],
  projects: [
    {
      title: 'CLASSNEXUS',
      subtitle: 'ERP MODEL',
      category: 'FULL-STACK WEB APP',
      image: '/images/project-classnexus.png',
      link: 'https://classnexus.onrender.com',
      features: [
        'MULTI-ROLE SYSTEM (ADMIN / STUDENT / TEACHER)',
        'ROLE-BASED ACCESS CONTROL',
        'POSTS & TWEETS PLATFORM',
        'IMAGE UPLOAD WITH MULTER'
      ]
    },
    {
      title: 'RHYTHMHUB',
      subtitle: 'MUSIC STREAMING',
      category: 'FULL-STACK APP',
      image: '/images/project-rhythmhub.png',
      link: '',
      features: [
        'FULL-STACK MUSIC PLATFORM',
        'LRU CACHING FOR PERFORMANCE',
        'ADAPTIVE UI THEMED BY ALBUM ART',
        'LIKE & FAVORITES SYSTEM'
      ]
    },
    {
      title: 'VOCABX',
      subtitle: 'VOCABULARY LEARNING',
      category: 'EDUCATIONAL APP',
      image: '/images/project-vocabx.png',
      link: 'https://vocabix.onrender.com',
      features: [
        'MCQ-BASED LEARNING SYSTEM',
        'MONGODB-BACKED STORAGE',
        'PROGRESS TRACKING',
        'INTERACTIVE QUIZ INTERFACE'
      ]
    }
  ],
  education: {
    university: 'GRAPHIC ERA UNIVERSITY',
    location: 'DEHRADUN, UTTARAKHAND',
    degree: 'BACHELOR OF COMPUTER APPLICATIONS',
    period: 'AUG 2023 — AUG 2026',
    status: 'GRADUATED — DEGREE COMPLETED',
    logo: ''
  },
  certifications: [
    {
      title: 'INTRO TO OPERATING SYSTEMS',
      issuer: 'SAYLOR ACADEMY',
      year: '2025',
      link: ''
    },
    {
      title: 'RESPONSIVE WEB DESIGN',
      issuer: 'FREECODECAMP',
      year: '2025',
      link: ''
    },
    {
      title: 'BACK END DEVELOPMENT & APIS',
      issuer: 'FREECODECAMP',
      year: '2025',
      link: ''
    },
    {
      title: 'JAVASCRIPT ALGORITHMS & DATA STRUCTURES',
      issuer: 'FREECODECAMP',
      year: '2025',
      link: ''
    }
  ],
  contact: {
    email: 'work.rishabh.bisht@gmail.com',
    phone: '+91 7906639729',
    location: 'DEHRADUN, UTTARAKHAND',
    github: 'https://github.com/rishabhbisht69',
    linkedin: 'https://linkedin.com/in/rishabhbisht69',
    twitter: 'https://twitter.com/rishabhbisht69',
    instagram: 'https://instagram.com/rishabhbisht69'
  }
}

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('portfolio_data_2026_v2')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        // Basic schema check
        if (parsed.profile && parsed.projects && parsed.skills) {
          // Merge Cloudinary default settings from env if undefined
          if (parsed.profile.cloudinaryCloudName === undefined) {
            parsed.profile.cloudinaryCloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || ''
          }
          if (parsed.profile.cloudinaryUploadPreset === undefined) {
            parsed.profile.cloudinaryUploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || ''
          }
          // Ensure education logo property exists
          if (parsed.education) {
            if (parsed.education.logo === undefined) {
              parsed.education.logo = ''
            }
          } else {
            parsed.education = { ...DEFAULT_PORTFOLIO_DATA.education }
          }
          return parsed
        }
      } catch (e) {
        console.error('Failed to parse portfolio data, loading defaults', e)
      }
    }
    return DEFAULT_PORTFOLIO_DATA
  })

  useEffect(() => {
    localStorage.setItem('portfolio_data_2026_v2', JSON.stringify(data))
  }, [data])

  const updateProfile = (profile) => {
    setData(prev => ({ ...prev, profile: { ...prev.profile, ...profile } }))
  }

  const updateStats = (stats) => {
    setData(prev => ({ ...prev, stats }))
  }

  const updateAboutStats = (aboutStats) => {
    setData(prev => ({ ...prev, aboutStats }))
  }

  const updateSkills = (skills) => {
    setData(prev => ({ ...prev, skills }))
  }

  const updateProjects = (projects) => {
    setData(prev => ({ ...prev, projects }))
  }

  const updateEducation = (education) => {
    setData(prev => ({ ...prev, education: { ...prev.education, ...education } }))
  }

  const updateCertifications = (certifications) => {
    setData(prev => ({ ...prev, certifications }))
  }

  const updateContact = (contact) => {
    setData(prev => ({ ...prev, contact: { ...prev.contact, ...contact } }))
  }

  const resetToDefault = () => {
    setData(DEFAULT_PORTFOLIO_DATA)
  }

  const importConfig = (config) => {
    if (config && typeof config === 'object' && config.profile && config.projects && config.skills) {
      setData(config)
      return true
    }
    return false
  }

  return (
    <PortfolioContext.Provider
      value={{
        ...data,
        updateProfile,
        updateStats,
        updateAboutStats,
        updateSkills,
        updateProjects,
        updateEducation,
        updateCertifications,
        updateContact,
        resetToDefault,
        importConfig,
        rawData: data
      }}
    >
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  const context = useContext(PortfolioContext)
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider')
  }
  return context
}
