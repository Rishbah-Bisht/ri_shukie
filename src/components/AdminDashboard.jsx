import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  User,
  Sliders,
  Briefcase,
  FileBadge,
  LogOut,
  Save,
  Trash2,
  Plus,
  RefreshCw,
  Download,
  Upload,
  ArrowUp,
  ArrowDown,
  Lock,
  Menu,
  X,
  PlusCircle,
  Eye,
  EyeOff,
  Sparkles
} from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'
import AdminLogin from './AdminLogin'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const portfolio = usePortfolio()

  // Authentication Gate
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem('portfolio_admin_auth') === 'true'
  })

  // Navigation states
  const [activeTab, setActiveTab] = useState('profile')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Success/Error toast messages
  const [toast, setToast] = useState({ message: '', type: '' })

  // Form states (pre-populated from context inside useEffect or local copy)
  const [profileForm, setProfileForm] = useState(portfolio.profile)
  const [statsForm, setStatsForm] = useState(portfolio.stats)
  const [aboutStatsForm, setAboutStatsForm] = useState(portfolio.aboutStats)
  const [skillsForm, setSkillsForm] = useState(portfolio.skills)
  const [projectsForm, setProjectsForm] = useState(portfolio.projects)
  const [educationForm, setEducationForm] = useState(portfolio.education)
  const [certificationsForm, setCertificationsForm] = useState(portfolio.certifications)
  const [contactForm, setContactForm] = useState(portfolio.contact)

  // Security - Password change states
  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [showPasswordFields, setShowPasswordFields] = useState(false)

  // Sync state with portfolio data if it changes (e.g., on reset or import)
  useEffect(() => {
    setProfileForm(portfolio.profile)
    setStatsForm(portfolio.stats)
    setAboutStatsForm(portfolio.aboutStats)
    setSkillsForm(portfolio.skills)
    setProjectsForm(portfolio.projects)
    setEducationForm(portfolio.education)
    setCertificationsForm(portfolio.certifications)
    setContactForm(portfolio.contact)
  }, [portfolio.rawData])

  // Show Toast Helper
  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast({ message: '', type: '' }), 3000)
  }

  // Handle Login
  const handleLoginSuccess = () => {
    sessionStorage.setItem('portfolio_admin_auth', 'true')
    setIsAuthenticated(true)
    showToast('AUTHENTICATED SUCCESSFULLY')
  }

  // Handle Logout
  const handleLogout = () => {
    sessionStorage.removeItem('portfolio_admin_auth')
    setIsAuthenticated(false)
    navigate('/')
  }

  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLoginSuccess} />
  }

  // Handle file upload (Cloudinary with local base64 fallback)
  const handleImageFileChange = async (e, callback) => {
    const file = e.target.files[0]
    if (!file) return

    // Limit check (5MB for Cloudinary uploads)
    if (file.size > 5 * 1024 * 1024) {
      showToast('IMAGE FILE TOO LARGE (MAX 5MB)', 'error')
      return
    }

    const cloudName = profileForm.cloudinaryCloudName?.trim()
    const uploadPreset = profileForm.cloudinaryUploadPreset?.trim()

    if (cloudName && uploadPreset) {
      showToast('UPLOADING TO CLOUDINARY...', 'info')
      const formData = new FormData()
      formData.append('file', file)
      formData.append('upload_preset', uploadPreset)

      try {
        const response = await fetch(
          `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
          {
            method: 'POST',
            body: formData,
          }
        )

        if (!response.ok) {
          throw new Error('Cloudinary upload failed')
        }

        const data = await response.json()
        if (data.secure_url) {
          callback(data.secure_url)
          showToast('IMAGE UPLOADED TO CLOUDINARY')
        } else {
          throw new Error('Invalid response structure')
        }
      } catch (err) {
        console.error('Cloudinary upload error:', err)
        showToast('CLOUDINARY UPLOAD FAILED. TRYING BASE64 FALLBACK...', 'error')
        convertToBase64(file, callback)
      }
    } else {
      showToast('CLOUDINARY NOT CONFIGURED. SAVING AS LOCAL BASE64...', 'info')
      convertToBase64(file, callback)
    }
  }

  const convertToBase64 = (file, callback) => {
    const reader = new FileReader()
    reader.onloadend = () => {
      callback(reader.result)
      showToast('IMAGE SAVED SUCCESSFULLY')
    }
    reader.readAsDataURL(file)
  }

  // Profile Save
  const handleSaveProfile = (e) => {
    e.preventDefault()
    portfolio.updateProfile(profileForm)
    portfolio.updateStats(statsForm)
    portfolio.updateAboutStats(aboutStatsForm)
    showToast('PROFILE AND STATS UPDATED')
  }

  // Contact Save
  const handleSaveContact = (e) => {
    e.preventDefault()
    portfolio.updateContact(contactForm)
    showToast('CONTACT INFORMATION SAVED')
  }

  // Skills Save & CRUD
  const handleSaveSkills = () => {
    portfolio.updateSkills(skillsForm)
    showToast('SKILLS CATEGORIES SAVED')
  }

  const handleSkillChange = (categoryIndex, skillIndex, field, value) => {
    const updated = [...skillsForm]
    updated[categoryIndex].skills[skillIndex][field] = value
    setSkillsForm(updated)
  }

  const addSkill = (categoryIndex) => {
    const updated = [...skillsForm]
    updated[categoryIndex].skills.push({
      iconName: 'Code',
      name: 'NEW SKILL',
      desc: 'SKILL DESCRIPTION HERE'
    })
    setSkillsForm(updated)
  }

  const deleteSkill = (categoryIndex, skillIndex) => {
    const updated = [...skillsForm]
    updated[categoryIndex].skills.splice(skillIndex, 1)
    setSkillsForm(updated)
  }

  // Projects Save & CRUD
  const handleSaveProjects = () => {
    portfolio.updateProjects(projectsForm)
    showToast('PROJECTS LIST SAVED')
  }

  const handleProjectChange = (index, field, value) => {
    const updated = [...projectsForm]
    updated[index][field] = value
    setProjectsForm(updated)
  }

  const handleProjectFeatureChange = (projIdx, featIdx, value) => {
    const updated = [...projectsForm]
    updated[projIdx].features[featIdx] = value.toUpperCase()
    setProjectsForm(updated)
  }

  const addProjectFeature = (projIdx) => {
    const updated = [...projectsForm]
    updated[projIdx].features.push('NEW FEATURE REQUIREMENT')
    setProjectsForm(updated)
  }

  const deleteProjectFeature = (projIdx, featIdx) => {
    const updated = [...projectsForm]
    updated[projIdx].features.splice(featIdx, 1)
    setProjectsForm(updated)
  }

  const addProject = () => {
    const newProject = {
      title: 'NEW PROJECT',
      subtitle: 'SUBTITLE / SUB-HEADING',
      category: 'WEB APP',
      image: '/images/project-classnexus.png',
      link: '',
      features: ['KEY FEATURE / SPECIFICATION ONE', 'KEY FEATURE / SPECIFICATION TWO']
    }
    setProjectsForm([...projectsForm, newProject])
  }

  const deleteProject = (index) => {
    if (confirm('ARE YOU SURE YOU WANT TO DELETE THIS PROJECT?')) {
      const updated = projectsForm.filter((_, idx) => idx !== index)
      setProjectsForm(updated)
    }
  }

  const moveProject = (index, direction) => {
    const updated = [...projectsForm]
    if (direction === 'up' && index > 0) {
      const temp = updated[index]
      updated[index] = updated[index - 1]
      updated[index - 1] = temp
    } else if (direction === 'down' && index < updated.length - 1) {
      const temp = updated[index]
      updated[index] = updated[index + 1]
      updated[index + 1] = temp
    }
    setProjectsForm(updated)
  }

  // Credentials Save & CRUD
  const handleSaveCredentials = (e) => {
    e.preventDefault()
    portfolio.updateEducation(educationForm)
    portfolio.updateCertifications(certificationsForm)
    showToast('EDUCATION AND CERTIFICATIONS SAVED')
  }

  const handleCertChange = (index, field, value) => {
    const updated = [...certificationsForm]
    updated[index][field] = value
    setCertificationsForm(updated)
  }

  const addCertification = () => {
    const newCert = {
      title: 'NEW CERTIFICATE TITLE',
      issuer: 'ISSUING AUTHORITY',
      year: new Date().getFullYear().toString(),
      link: ''
    }
    setCertificationsForm([...certificationsForm, newCert])
  }

  const deleteCertification = (index) => {
    if (confirm('ARE YOU SURE YOU WANT TO DELETE THIS CERTIFICATE?')) {
      const updated = certificationsForm.filter((_, idx) => idx !== index)
      setCertificationsForm(updated)
    }
  }

  // JSON Config Backup & Restore
  const handleExportConfig = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(portfolio.rawData, null, 2)
    )}`
    const downloadAnchor = document.createElement('a')
    downloadAnchor.setAttribute('href', jsonString)
    downloadAnchor.setAttribute('download', `portfolio-config-${portfolio.profile.name.toLowerCase().replace(/\s+/g, '-')}.json`)
    document.body.appendChild(downloadAnchor)
    downloadAnchor.click()
    downloadAnchor.remove()
    showToast('CONFIGURATION FILE DOWNLOADED')
  }

  const handleImportConfig = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target.result)
          const success = portfolio.importConfig(parsed)
          if (success) {
            showToast('PORTFOLIO RESTORED FROM FILE')
          } else {
            showToast('INVALID PORTFOLIO SCHEMA', 'error')
          }
        } catch (err) {
          showToast('FAILED TO PARSE JSON CONFIG', 'error')
        }
      }
      reader.readAsText(file)
    }
  }

  const handleResetDefaults = () => {
    if (confirm('RESET ALL CONFIGURATION TO INITIAL DEFAULT DETAILS? (ALL CUSTOM EDITS WILL BE LOST)')) {
      portfolio.resetToDefault()
      showToast('RESET TO INITIAL PORTFOLIO DATA')
    }
  }

  // Change password handler
  const handleChangePassword = (e) => {
    e.preventDefault()
    const savedPassword = localStorage.getItem('portfolio_admin_password') || 'admin123'
    if (oldPassword !== savedPassword) {
      showToast('OLD PASSWORD IS INCORRECT', 'error')
      return
    }
    if (!newPassword || newPassword.trim().length < 4) {
      showToast('NEW PASSWORD MUST BE AT LEAST 4 CHARACTERS', 'error')
      return
    }
    localStorage.setItem('portfolio_admin_password', newPassword.trim())
    showToast('ADMIN PASSWORD UPDATED')
    setOldPassword('')
    setNewPassword('')
    setShowPasswordFields(false)
  }

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-gray-900 flex font-inter">
      {/* ─── TOAST NOTIFICATION ─── */}
      {toast.message && (
        <div
          className={`fixed top-6 right-6 z-50 px-6 py-4 rounded-lg shadow-xl font-semibold tracking-widest uppercase text-xs border ${
            toast.type === 'error'
              ? 'bg-red-50 border-red-500 text-red-700'
              : 'bg-accent/10 border-accent text-accent'
          }`}
        >
          {toast.message}
        </div>
      )}

      {/* ─── SIDEBAR NAVIGATION (DESKTOP) ─── */}
      <aside className="hidden md:flex flex-col w-72 bg-white border-r border-gray-200 py-8 px-6 shrink-0 justify-between">
        <div>
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center border border-accent/30">
              <Sparkles className="text-accent w-4 h-4" />
            </div>
            <div>
              <h1 className="text-sm font-semibold tracking-widest uppercase">ADMIN PANEL</h1>
              <p className="text-[9px] font-semibold text-gray-400 tracking-widest uppercase">PORTFOLIO CMS</p>
            </div>
          </div>

          <nav className="flex flex-col gap-2">
            {[
              { id: 'profile', label: 'PROFILE & STATS', icon: User },
              { id: 'skills', label: 'SKILLS LIST', icon: Sliders },
              { id: 'projects', label: 'PROJECTS (CRUD)', icon: Briefcase },
              { id: 'credentials', label: 'CREDENTIALS', icon: FileBadge }
            ].map((tab) => {
              const TabIcon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-semibold tracking-widest uppercase transition-all text-left cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-accent text-white shadow-lg shadow-accent/10'
                      : 'text-gray-400 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  <TabIcon size={16} />
                  {tab.label}
                </button>
              )
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-3">
          <Link
            to="/"
            className="w-full flex items-center justify-center gap-2 border border-gray-200 hover:border-gray-300 px-4 py-3 rounded-lg text-xs font-semibold tracking-widest uppercase text-gray-600 hover:text-gray-900 transition-all text-center"
          >
            VIEW PORTFOLIO
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-red-50 border border-red-300 hover:bg-red-100 text-red-600 px-4 py-3 rounded-lg text-xs font-semibold tracking-widest uppercase transition-all cursor-pointer"
          >
            <LogOut size={14} />
            LOG OUT
          </button>
        </div>
      </aside>

      {/* ─── MOBILE HEADER & SIDEBAR OVERLAY ─── */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex md:hidden items-center justify-between bg-white border-b border-gray-200 py-4 px-5 z-30">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center border border-accent/30">
              <Sparkles className="text-accent w-3 h-3" />
            </div>
            <span className="text-xs font-semibold tracking-widest uppercase">ADMIN PANEL</span>
          </div>

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1 text-gray-700 hover:text-gray-900 cursor-pointer"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </header>

        {/* Mobile menu drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-40 md:hidden bg-white/95 flex flex-col pt-20 px-6 pb-8">
            <nav className="flex flex-col gap-3">
              {[
                { id: 'profile', label: 'PROFILE & STATS', icon: User },
                { id: 'skills', label: 'SKILLS LIST', icon: Sliders },
                { id: 'projects', label: 'PROJECTS (CRUD)', icon: Briefcase },
                { id: 'credentials', label: 'CREDENTIALS', icon: FileBadge }
              ].map((tab) => {
                const TabIcon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-4 rounded-lg text-xs font-semibold tracking-widest uppercase transition-all text-left cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-accent text-white shadow-lg shadow-accent/10'
                        : 'text-gray-500 bg-white'
                    }`}
                  >
                    <TabIcon size={16} />
                    {tab.label}
                  </button>
                )}
              )}
            </nav>

            <div className="mt-auto flex flex-col gap-3">
              <Link
                to="/"
                className="w-full flex items-center justify-center gap-2 border border-gray-200 px-4 py-4 rounded-lg text-xs font-semibold tracking-widest uppercase text-gray-600 text-center"
              >
                VIEW PORTFOLIO
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 bg-red-50 border border-red-300 text-red-600 px-4 py-4 rounded-lg text-xs font-semibold tracking-widest uppercase cursor-pointer"
              >
                <LogOut size={14} />
                LOG OUT
              </button>
            </div>
          </div>
        )}

        {/* ─── MAIN DASHBOARD BODY ─── */}
        <main className="flex-1 overflow-y-auto py-8 md:py-12 px-5 sm:px-8 md:px-12 max-w-5xl w-full mx-auto">
          {/* TAB 1: PROFILE & BASIC CONFIG */}
          {activeTab === 'profile' && (
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="text-xl md:text-2xl font-semibold tracking-widest uppercase">PROFILE & STATS</h2>
                <p className="text-xs text-gray-400 tracking-widest uppercase mt-1">EDIT PRIMARY PERSONAL DETAILS AND LANDING INFORMATION</p>
              </div>

              <form onSubmit={handleSaveProfile} className="flex flex-col gap-6 bg-white border border-gray-200 p-6 md:p-8 rounded-xl backdrop-blur-md">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">FULL NAME</label>
                    <input
                      type="text"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value.toUpperCase() })}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm font-semibold tracking-widest uppercase text-gray-900 focus:border-accent focus:outline-none"
                      required
                    />
                  </div>

                  {/* Video URL */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">HERO VIDEO URL</label>
                    <input
                      type="text"
                      value={profileForm.videoUrl}
                      onChange={(e) => setProfileForm({ ...profileForm, videoUrl: e.target.value })}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-900 focus:border-accent focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Tagline */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">HERO TAGLINE (NEWLINES SUPPORTED)</label>
                    <textarea
                      value={profileForm.tagline}
                      onChange={(e) => setProfileForm({ ...profileForm, tagline: e.target.value.toUpperCase() })}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm font-semibold tracking-widest uppercase text-gray-900 focus:border-accent focus:outline-none h-24 resize-none"
                      required
                    />
                  </div>

                  {/* Short Description */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">HERO DESCRIPTION BLOCK</label>
                    <textarea
                      value={profileForm.description}
                      onChange={(e) => setProfileForm({ ...profileForm, description: e.target.value.toUpperCase() })}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm font-semibold tracking-widest uppercase text-gray-900 focus:border-accent focus:outline-none h-24 resize-none"
                      required
                    />
                  </div>
                </div>

                {/* About Bio Section */}
                <div className="border-t border-gray-200 pt-6 mt-4">
                  <h3 className="text-sm font-semibold tracking-widest uppercase mb-4 text-accent">ABOUT STORY HEADLINES & COPY</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">BIO SECTION LABEL</label>
                      <input
                        type="text"
                        value={profileForm.bioLabel}
                        onChange={(e) => setProfileForm({ ...profileForm, bioLabel: e.target.value.toUpperCase() })}
                        className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm font-semibold tracking-widest uppercase text-gray-900 focus:border-accent focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">BIO HEADLINE</label>
                      <input
                        type="text"
                        value={profileForm.bioHeadline}
                        onChange={(e) => setProfileForm({ ...profileForm, bioHeadline: e.target.value.toUpperCase() })}
                        className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm font-semibold tracking-widest uppercase text-gray-900 focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-6 mb-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">BIOGRAPHY PARAGRAPH 1</label>
                      <textarea
                        value={profileForm.bioParagraph1}
                        onChange={(e) => setProfileForm({ ...profileForm, bioParagraph1: e.target.value.toUpperCase() })}
                        className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-xs font-semibold tracking-wide uppercase text-gray-700 focus:border-accent focus:outline-none h-24 leading-relaxed"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">BIOGRAPHY PARAGRAPH 2</label>
                      <textarea
                        value={profileForm.bioParagraph2}
                        onChange={(e) => setProfileForm({ ...profileForm, bioParagraph2: e.target.value.toUpperCase() })}
                        className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-xs font-semibold tracking-wide uppercase text-gray-700 focus:border-accent focus:outline-none h-24 leading-relaxed"
                      />
                    </div>
                  </div>

                  {/* Portrait upload */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">PORTRAIT IMAGE</label>
                      <div className="flex gap-4 items-center">
                        <img src={profileForm.portrait} alt="Portrait preview" className="w-16 h-16 rounded object-cover border border-gray-200" />
                        <div className="flex-1 flex flex-col gap-1.5">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleImageFileChange(e, (base64) => setProfileForm({ ...profileForm, portrait: base64 }))}
                            className="hidden"
                            id="portrait-file-upload"
                          />
                          <label
                            htmlFor="portrait-file-upload"
                            className="bg-gray-100 hover:bg-gray-200 px-4 py-2.5 rounded text-[10px] font-semibold tracking-widest uppercase text-center cursor-pointer transition-all border border-gray-200 hover:border-gray-300 flex items-center justify-center gap-2"
                          >
                            <Upload size={12} />
                            UPLOAD IMAGE FILE
                          </label>
                          <input
                            type="text"
                            placeholder="OR ENTER IMAGE URL"
                            value={profileForm.portrait}
                            onChange={(e) => setProfileForm({ ...profileForm, portrait: e.target.value })}
                            className="bg-gray-50 border border-gray-200 rounded p-2 text-[10px] text-gray-900 focus:border-accent focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cloudinary Integration Settings */}
                <div className="border-t border-gray-200 pt-6 mt-4">
                  <h3 className="text-sm font-semibold tracking-widest uppercase mb-2 text-accent">CLOUDINARY IMAGE STORAGE SETTINGS</h3>
                  <p className="text-[10px] text-gray-400 tracking-widest uppercase mb-4">
                    ENTER YOUR CREDENTIALS TO STORE UPLOADED IMAGES ON CLOUDINARY RATHER THAN IN LOCAL STORAGE.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Cloudinary Cloud Name */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">CLOUDINARY CLOUD NAME</label>
                      <input
                        type="text"
                        placeholder="E.G. DXABC123"
                        value={profileForm.cloudinaryCloudName || ''}
                        onChange={(e) => setProfileForm({ ...profileForm, cloudinaryCloudName: e.target.value })}
                        className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-900 focus:border-accent focus:outline-none"
                      />
                    </div>

                    {/* Cloudinary Upload Preset */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">CLOUDINARY UNSIGNED UPLOAD PRESET</label>
                      <input
                        type="text"
                        placeholder="E.G. PORTFOLIO_PRESET"
                        value={profileForm.cloudinaryUploadPreset || ''}
                        onChange={(e) => setProfileForm({ ...profileForm, cloudinaryUploadPreset: e.target.value })}
                        className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-900 focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Hero Stats */}
                <div className="border-t border-gray-200 pt-6 mt-4">
                  <h3 className="text-sm font-semibold tracking-widest uppercase mb-4 text-accent">HERO LANDING STATS</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {statsForm.map((stat, i) => (
                      <div key={i} className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex flex-col gap-3">
                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] font-semibold tracking-widest text-gray-400 uppercase">VALUE (NUMBER)</label>
                          <input
                            type="text"
                            value={stat.number}
                            onChange={(e) => {
                              const updated = [...statsForm]
                              updated[i].number = e.target.value.toUpperCase()
                              setStatsForm(updated)
                            }}
                            className="bg-gray-50 border border-gray-200 rounded p-2 text-xs font-semibold tracking-widest uppercase text-gray-900 focus:border-accent"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] font-semibold tracking-widest text-gray-400 uppercase">LABEL (NEWLINES SUPPORTED)</label>
                          <input
                            type="text"
                            value={stat.label}
                            onChange={(e) => {
                              const updated = [...statsForm]
                              updated[i].label = e.target.value.toUpperCase()
                              setStatsForm(updated)
                            }}
                            className="bg-gray-50 border border-gray-200 rounded p-2 text-xs font-semibold tracking-widest uppercase text-gray-900 focus:border-accent"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* About Section Stats */}
                <div className="border-t border-gray-200 pt-6 mt-4">
                  <h3 className="text-sm font-semibold tracking-widest uppercase mb-4 text-accent">ABOUT STORY STATS</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {aboutStatsForm.map((stat, i) => (
                      <div key={i} className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex flex-col gap-3">
                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] font-semibold tracking-widest text-gray-400 uppercase">VALUE (E.G. GRAD / BCA)</label>
                          <input
                            type="text"
                            value={stat.value}
                            onChange={(e) => {
                              const updated = [...aboutStatsForm]
                              updated[i].value = e.target.value.toUpperCase()
                              setAboutStatsForm(updated)
                            }}
                            className="bg-gray-50 border border-gray-200 rounded p-2 text-xs font-semibold tracking-widest uppercase text-gray-900 focus:border-accent"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] font-semibold tracking-widest text-gray-400 uppercase">LABEL (E.G. STATUS / DEGREE)</label>
                          <input
                            type="text"
                            value={stat.label}
                            onChange={(e) => {
                              const updated = [...aboutStatsForm]
                              updated[i].label = e.target.value.toUpperCase()
                              setAboutStatsForm(updated)
                            }}
                            className="bg-gray-50 border border-gray-200 rounded p-2 text-xs font-semibold tracking-widest uppercase text-gray-900 focus:border-accent"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    type="submit"
                    className="bg-accent hover:bg-accent/90 text-white font-semibold px-6 py-3.5 rounded-lg text-xs tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-accent/10"
                  >
                    <Save size={14} />
                    SAVE PROFILE &amp; STATS
                  </button>
                </div>
              </form>

              {/* CONTACT DETAILS & SOCIAL LINKS */}
              <div>
                <h3 className="text-lg font-semibold tracking-widest uppercase">CONTACT &amp; SOCIAL LINKS</h3>
                <p className="text-xs text-gray-400 tracking-widest uppercase mt-1">EDIT CHANNELS FOR COMMUNICATION AND LINK TARGETS</p>
              </div>

              <form onSubmit={handleSaveContact} className="flex flex-col gap-6 bg-white border border-gray-200 p-6 md:p-8 rounded-xl backdrop-blur-md">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">EMAIL ADDRESS</label>
                    <input
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-900 focus:border-accent focus:outline-none"
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">PHONE NUMBER</label>
                    <input
                      type="text"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm font-semibold text-gray-900 focus:border-accent focus:outline-none"
                      required
                    />
                  </div>

                  {/* Location */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">LOCATION</label>
                    <input
                      type="text"
                      value={contactForm.location}
                      onChange={(e) => setContactForm({ ...contactForm, location: e.target.value.toUpperCase() })}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm font-semibold tracking-widest uppercase text-gray-900 focus:border-accent focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-gray-200 pt-6 mt-4">
                  {/* GitHub */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">GITHUB LINK</label>
                    <input
                      type="url"
                      value={contactForm.github}
                      onChange={(e) => setContactForm({ ...contactForm, github: e.target.value })}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-900 focus:border-accent focus:outline-none"
                    />
                  </div>

                  {/* LinkedIn */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">LINKEDIN LINK</label>
                    <input
                      type="url"
                      value={contactForm.linkedin}
                      onChange={(e) => setContactForm({ ...contactForm, linkedin: e.target.value })}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-900 focus:border-accent focus:outline-none"
                    />
                  </div>

                  {/* Twitter */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">TWITTER / X LINK</label>
                    <input
                      type="url"
                      value={contactForm.twitter}
                      onChange={(e) => setContactForm({ ...contactForm, twitter: e.target.value })}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-900 focus:border-accent focus:outline-none"
                    />
                  </div>

                  {/* Instagram */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">INSTAGRAM LINK</label>
                    <input
                      type="url"
                      value={contactForm.instagram}
                      onChange={(e) => setContactForm({ ...contactForm, instagram: e.target.value })}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-900 focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    type="submit"
                    className="bg-accent hover:bg-accent/90 text-white font-semibold px-6 py-3.5 rounded-lg text-xs tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-accent/10"
                  >
                    <Save size={14} />
                    SAVE CONTACT INFO
                  </button>
                </div>
              </form>

              {/* SECURITY - PASSWORD MANAGEMENT */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowPasswordFields(!showPasswordFields)}
                  className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-gray-400 hover:text-gray-900 transition-colors cursor-pointer border border-gray-200 px-4 py-2.5 rounded-lg bg-white"
                >
                  <Lock size={12} />
                  {showPasswordFields ? 'HIDE SECURITY OPTIONS' : 'CHANGE ADMIN PASSWORD'}
                </button>
              </div>

              {showPasswordFields && (
                <form onSubmit={handleChangePassword} className="flex flex-col gap-6 bg-white border border-gray-200 p-6 md:p-8 rounded-xl backdrop-blur-md">
                  <h3 className="text-sm font-semibold tracking-widest uppercase text-accent">CHANGE SECURITY ACCESS PASSWORD</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">CURRENT PASSWORD</label>
                      <input
                        type="password"
                        value={oldPassword}
                        onChange={(e) => setOldPassword(e.target.value)}
                        className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-900 focus:border-accent focus:outline-none"
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">NEW PASSWORD (MIN 4 CHARS)</label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-900 focus:border-accent focus:outline-none"
                        required
                      />
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="bg-accent hover:bg-accent/90 text-white font-semibold px-6 py-3.5 rounded-lg text-xs tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer"
                    >
                      UPDATE PASSWORD
                    </button>
                  </div>
                </form>
              )}

              {/* DANGER AREA & DATABASE UTILITIES */}
              <div className="border-t border-gray-200 pt-10 mt-6 flex flex-col gap-6">
                <div>
                  <h3 className="text-lg font-semibold tracking-widest uppercase text-red-500">DATABASE TOOLS &amp; MAINTENANCE</h3>
                  <p className="text-xs text-gray-400 tracking-widest uppercase mt-1">BACKUP, RESTORE, OR RESET SYSTEM CONFIGURATION FILES</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Backup */}
                  <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col justify-between gap-4">
                    <div>
                      <h4 className="text-xs font-semibold tracking-widest uppercase text-gray-900">BACKUP DATABASE</h4>
                      <p className="text-[10px] text-gray-400 mt-1 leading-relaxed uppercase">DOWNLOAD YOUR ENTIRE PORTFOLIO CONTENT AS A JSON BACKUP FILE TO PRESERVE YOUR EDITS SAFELY.</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleExportConfig}
                      className="w-fit bg-accent hover:bg-accent/90 text-white font-semibold px-4 py-2.5 rounded text-[10px] tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <Download size={12} />
                      DOWNLOAD JSON BACKUP
                    </button>
                  </div>

                  {/* Restore */}
                  <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col justify-between gap-4">
                    <div>
                      <h4 className="text-xs font-semibold tracking-widest uppercase text-gray-900">RESTORE CONFIG</h4>
                      <p className="text-[10px] text-gray-400 mt-1 leading-relaxed uppercase">UPLOAD A PREVIOUSLY DOWNLOADED PORTFOLIO CONFIG JSON FILE TO RESTORE ALL SECTIONS AT ONCE.</p>
                    </div>
                    <div>
                      <input
                        type="file"
                        accept=".json"
                        onChange={handleImportConfig}
                        className="hidden"
                        id="config-json-upload"
                      />
                      <label
                        htmlFor="config-json-upload"
                        className="w-fit bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold px-4 py-2.5 rounded text-[10px] tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer border border-gray-200 text-center"
                      >
                        <Upload size={12} />
                        UPLOAD JSON FILE
                      </label>
                    </div>
                  </div>

                  {/* Reset */}
                  <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col justify-between gap-4">
                    <div>
                      <h4 className="text-xs font-semibold tracking-widest uppercase text-red-500">RESET TO DEFAULT</h4>
                      <p className="text-[10px] text-gray-400 mt-1 leading-relaxed uppercase">WIPE ALL CUSTOMIZATIONS AND REVERT EVERY ELEMENT BACK TO THE SYSTEM INITIAL HARDCODED STATE.</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleResetDefaults}
                      className="w-fit bg-red-50 border border-red-300 hover:bg-red-100 text-red-600 font-semibold px-4 py-2.5 rounded text-[10px] tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <RefreshCw size={12} />
                      RESET ENTIRE DATA
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SKILLS LISTS */}
          {activeTab === 'skills' && (
            <div className="flex flex-col gap-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl md:text-2xl font-semibold tracking-widest uppercase">SKILLS LIST</h2>
                  <p className="text-xs text-gray-400 tracking-widest uppercase mt-1">MANAGE SYSTEM TECHNICAL AND FUNCTIONAL CAPABILITIES</p>
                </div>
                <button
                  type="button"
                  onClick={handleSaveSkills}
                  className="bg-accent hover:bg-accent/90 text-white font-semibold px-5 py-3 rounded-lg text-xs tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-accent/10"
                >
                  <Save size={14} />
                  SAVE SKILLS LIST
                </button>
              </div>

              {skillsForm.map((group, gi) => (
                <div key={group.category} className="bg-white border border-gray-200 p-6 md:p-8 rounded-xl backdrop-blur-md flex flex-col gap-6">
                  <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                    <h3 className="text-sm font-semibold tracking-widest uppercase text-accent">{group.category} SKILLS ({group.skills.length})</h3>
                    <button
                      type="button"
                      onClick={() => addSkill(gi)}
                      className="text-[10px] font-semibold tracking-widest uppercase text-gray-500 hover:text-gray-900 flex items-center gap-1 bg-white hover:bg-gray-100 px-3 py-1.5 rounded transition-all cursor-pointer"
                    >
                      <Plus size={12} />
                      ADD SKILL TO {group.category}
                    </button>
                  </div>

                  <div className="flex flex-col gap-4">
                    {group.skills.map((skill, si) => (
                      <div key={si} className="bg-gray-50 border border-gray-200 p-4 rounded-lg flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1">
                          {/* Name */}
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[9px] font-semibold tracking-widest text-gray-400 uppercase">SKILL NAME</label>
                            <input
                              type="text"
                              value={skill.name}
                              onChange={(e) => handleSkillChange(gi, si, 'name', e.target.value.toUpperCase())}
                              className="bg-white border border-gray-200 rounded p-2 text-xs font-semibold tracking-widest uppercase text-gray-900 focus:border-accent focus:outline-none"
                              required
                            />
                          </div>

                          {/* Lucide Icon Name */}
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[9px] font-semibold tracking-widest text-gray-400 uppercase">LUCIDE ICON NAME</label>
                            <select
                              value={skill.iconName}
                              onChange={(e) => handleSkillChange(gi, si, 'iconName', e.target.value)}
                              className="bg-white border border-gray-200 rounded p-2 text-xs font-semibold uppercase text-gray-900 focus:border-accent focus:outline-none cursor-pointer"
                            >
                              {['Code', 'FileCode', 'Globe', 'Server', 'Database', 'Brain', 'Search', 'MessageSquare', 'Users', 'Clock', 'Award', 'Terminal', 'Cpu', 'Layers', 'Grid', 'Hash', 'Layout', 'Settings'].map(name => (
                                <option key={name} value={name}>{name.toUpperCase()}</option>
                              ))}
                            </select>
                          </div>

                          {/* Description */}
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[9px] font-semibold tracking-widest text-gray-400 uppercase">SKILL DESCRIPTION</label>
                            <input
                              type="text"
                              value={skill.desc}
                              onChange={(e) => handleSkillChange(gi, si, 'desc', e.target.value.toUpperCase())}
                              className="bg-white border border-gray-200 rounded p-2 text-xs font-semibold tracking-wide uppercase text-gray-900 focus:border-accent focus:outline-none"
                              required
                            />
                          </div>
                        </div>

                        {/* Delete Skill */}
                        <button
                          type="button"
                          onClick={() => deleteSkill(gi, si)}
                          className="text-red-400 hover:text-red-300 bg-red-50 hover:bg-red-100 p-2.5 rounded border border-red-300 transition-all cursor-pointer self-end md:self-center"
                          title="Delete Skill"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleSaveSkills}
                  className="bg-accent hover:bg-accent/90 text-white font-semibold px-6 py-3.5 rounded-lg text-xs tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-accent/10"
                >
                  <Save size={14} />
                  SAVE ALL SKILLS
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: PROJECTS CRUD */}
          {activeTab === 'projects' && (
            <div className="flex flex-col gap-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl md:text-2xl font-semibold tracking-widest uppercase">PROJECTS (CRUD)</h2>
                  <p className="text-xs text-gray-400 tracking-widest uppercase mt-1">ADD, EDIT, DELETE, AND REORDER PORTFOLIO PROJECTS</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={addProject}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold px-4 py-3 rounded-lg text-xs tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer border border-gray-200"
                  >
                    <Plus size={14} />
                    ADD NEW PROJECT
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveProjects}
                    className="bg-accent hover:bg-accent/90 text-white font-semibold px-5 py-3 rounded-lg text-xs tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-accent/10"
                  >
                    <Save size={14} />
                    SAVE PROJECTS
                  </button>
                </div>
              </div>

              {projectsForm.map((project, pi) => (
                <div key={pi} className="bg-white border border-gray-200 p-6 md:p-8 rounded-xl backdrop-blur-md flex flex-col gap-6 relative overflow-hidden">
                  {/* Glow overlay */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full blur-2xl" />

                  {/* Heading header */}
                  <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-accent border border-accent/20 bg-accent/5 px-2 py-0.5 rounded">PROJECT #{pi + 1}</span>
                      <h3 className="text-sm font-semibold tracking-widest uppercase">{project.title || 'UNTITLED PROJECT'}</h3>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Move Up */}
                      <button
                        type="button"
                        onClick={() => moveProject(pi, 'up')}
                        disabled={pi === 0}
                        className="p-1.5 rounded bg-gray-50 border border-gray-200 text-gray-500 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
                        title="Move Up"
                      >
                        <ArrowUp size={12} />
                      </button>

                      {/* Move Down */}
                      <button
                        type="button"
                        onClick={() => moveProject(pi, 'down')}
                        disabled={pi === projectsForm.length - 1}
                        className="p-1.5 rounded bg-gray-50 border border-gray-200 text-gray-500 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
                        title="Move Down"
                      >
                        <ArrowDown size={12} />
                      </button>

                      {/* Delete project */}
                      <button
                        type="button"
                        onClick={() => deleteProject(pi)}
                        className="text-red-400 hover:text-red-300 bg-red-50 hover:bg-red-100 p-1.5 border border-red-300 rounded transition-all cursor-pointer ml-2"
                        title="Delete Project"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>

                  {/* Primary fields */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">PROJECT TITLE</label>
                      <input
                        type="text"
                        value={project.title}
                        onChange={(e) => handleProjectChange(pi, 'title', e.target.value.toUpperCase())}
                        className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-xs font-semibold tracking-widest uppercase text-gray-900 focus:border-accent"
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">SUBTITLE / EXTRA DETAIL</label>
                      <input
                        type="text"
                        value={project.subtitle}
                        onChange={(e) => handleProjectChange(pi, 'subtitle', e.target.value.toUpperCase())}
                        className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-xs font-semibold tracking-widest uppercase text-gray-900 focus:border-accent"
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">CATEGORY / TECH TAG</label>
                      <input
                        type="text"
                        value={project.category}
                        onChange={(e) => handleProjectChange(pi, 'category', e.target.value.toUpperCase())}
                        className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-xs font-semibold tracking-widest uppercase text-gray-900 focus:border-accent"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Live URL */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">LIVE PROJECT URL (LEAVE BLANK IF NONE)</label>
                      <input
                        type="url"
                        value={project.link}
                        onChange={(e) => handleProjectChange(pi, 'link', e.target.value)}
                        className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-xs text-gray-900 focus:border-accent"
                      />
                    </div>

                    {/* Image Uploader */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">PROJECT THUMBNAIL IMAGE</label>
                      <div className="flex gap-4 items-center">
                        <img src={project.image} alt="Thumbnail preview" className="w-16 h-12 rounded object-cover border border-gray-200 shrink-0" />
                        <div className="flex-1 flex flex-col gap-1.5">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleImageFileChange(e, (base64) => handleProjectChange(pi, 'image', base64))}
                            className="hidden"
                            id={`project-file-${pi}`}
                          />
                          <label
                            htmlFor={`project-file-${pi}`}
                            className="bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded text-[9px] font-semibold tracking-widest uppercase text-center cursor-pointer border border-gray-200 flex items-center justify-center gap-1.5"
                          >
                            <Upload size={10} />
                            UPLOAD IMAGE FILE
                          </label>
                          <input
                            type="text"
                            placeholder="OR ENTER THUMBNAIL URL"
                            value={project.image}
                            onChange={(e) => handleProjectChange(pi, 'image', e.target.value)}
                            className="bg-gray-50 border border-gray-200 rounded p-1.5 text-[9px] text-gray-900 focus:border-accent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bullet points / Features */}
                  <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg flex flex-col gap-4">
                    <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                      <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">PROJECT FEATURES / BULLET POINTS ({project.features.length})</label>
                      <button
                        type="button"
                        onClick={() => addProjectFeature(pi)}
                        className="text-[9px] font-semibold tracking-widest uppercase text-accent hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <PlusCircle size={10} />
                        ADD BULLET
                      </button>
                    </div>

                    <div className="flex flex-col gap-2">
                      {project.features.map((feat, fi) => (
                        <div key={fi} className="flex items-center gap-2">
                          <span className="text-accent text-xs">▸</span>
                          <input
                            type="text"
                            value={feat}
                            onChange={(e) => handleProjectFeatureChange(pi, fi, e.target.value)}
                            className="flex-1 bg-white border border-gray-200 rounded p-2 text-xs font-semibold tracking-wide uppercase text-gray-900 focus:border-accent"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => deleteProjectFeature(pi, fi)}
                            className="text-red-400 hover:text-red-300 bg-red-50 hover:bg-red-100 p-2 rounded border border-red-300 transition-all cursor-pointer"
                            title="Delete Bullet"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              {projectsForm.length === 0 && (
                <div className="text-center py-12 bg-white border border-gray-200 rounded-xl">
                  <p className="text-xs text-gray-400 tracking-widest uppercase">NO PROJECTS CREATED. CLICK ADD PROJECT TO BEGIN.</p>
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleSaveProjects}
                  className="bg-accent hover:bg-accent/90 text-white font-semibold px-6 py-3.5 rounded-lg text-xs tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-accent/10"
                >
                  <Save size={14} />
                  SAVE ALL PROJECTS
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: CREDENTIALS (EDUCATION & CERTIFICATIONS) */}
          {activeTab === 'credentials' && (
            <form onSubmit={handleSaveCredentials} className="flex flex-col gap-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl md:text-2xl font-semibold tracking-widest uppercase">CREDENTIALS</h2>
                  <p className="text-xs text-gray-400 tracking-widest uppercase mt-1">EDIT EDUCATION BACKGROUND AND MANAGE CERTIFICATES LIST</p>
                </div>
                <button
                  type="submit"
                  className="bg-accent hover:bg-accent/90 text-white font-semibold px-5 py-3 rounded-lg text-xs tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-accent/10"
                >
                  <Save size={14} />
                  SAVE CREDENTIALS
                </button>
              </div>

              {/* Education block */}
              <div className="bg-white border border-gray-200 p-6 md:p-8 rounded-xl backdrop-blur-md flex flex-col gap-6">
                <h3 className="text-sm font-semibold tracking-widest uppercase text-accent border-b border-gray-200 pb-4">EDUCATION BACKGROUND</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* University */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">UNIVERSITY / SCHOOL</label>
                    <input
                      type="text"
                      value={educationForm.university}
                      onChange={(e) => setEducationForm({ ...educationForm, university: e.target.value.toUpperCase() })}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-xs font-semibold tracking-widest uppercase text-gray-900 focus:border-accent"
                      required
                    />
                  </div>

                  {/* Location */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">LOCATION</label>
                    <input
                      type="text"
                      value={educationForm.location}
                      onChange={(e) => setEducationForm({ ...educationForm, location: e.target.value.toUpperCase() })}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-xs font-semibold tracking-widest uppercase text-gray-900 focus:border-accent"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Degree */}
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">DEGREE / CERTIFIED PROGRAM</label>
                    <input
                      type="text"
                      value={educationForm.degree}
                      onChange={(e) => setEducationForm({ ...educationForm, degree: e.target.value.toUpperCase() })}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-xs font-semibold tracking-widest uppercase text-gray-900 focus:border-accent"
                      required
                    />
                  </div>

                  {/* Period */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">TIME PERIOD</label>
                    <input
                      type="text"
                      value={educationForm.period}
                      onChange={(e) => setEducationForm({ ...educationForm, period: e.target.value.toUpperCase() })}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-xs font-semibold tracking-widest uppercase text-gray-900 focus:border-accent"
                      required
                    />
                  </div>
                </div>

                {/* Status */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">GRADUATION STATUS (E.G. COMPLETED / PURSUING)</label>
                  <input
                    type="text"
                    value={educationForm.status}
                    onChange={(e) => setEducationForm({ ...educationForm, status: e.target.value.toUpperCase() })}
                    className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-xs font-semibold tracking-widest uppercase text-gray-900 focus:border-accent"
                    required
                  />
                </div>

                {/* College Logo Uploader */}
                <div className="flex flex-col gap-2 border-t border-gray-200 pt-6 mt-4">
                  <label className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">COLLEGE / UNIVERSITY LOGO</label>
                  <div className="flex gap-4 items-center">
                    {educationForm.logo ? (
                      <img src={educationForm.logo} alt="College logo preview" className="w-16 h-16 rounded object-contain border border-gray-200 shrink-0 p-1 bg-gray-50" />
                    ) : (
                      <div className="w-16 h-16 rounded border border-gray-200 border-dashed shrink-0 flex items-center justify-center text-[10px] text-gray-300 font-semibold tracking-widest uppercase">NO LOGO</div>
                    )}
                    <div className="flex-1 flex flex-col gap-1.5">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageFileChange(e, (url) => setEducationForm({ ...educationForm, logo: url }))}
                        className="hidden"
                        id="education-logo-upload"
                      />
                      <label
                        htmlFor="education-logo-upload"
                        className="bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded text-[9px] font-semibold tracking-widest uppercase text-center cursor-pointer border border-gray-200 flex items-center justify-center gap-1.5 transition-all"
                      >
                        <Upload size={10} />
                        UPLOAD LOGO IMAGE
                      </label>
                      <input
                        type="text"
                        placeholder="OR ENTER LOGO IMAGE URL"
                        value={educationForm.logo || ''}
                        onChange={(e) => setEducationForm({ ...educationForm, logo: e.target.value })}
                        className="bg-gray-50 border border-gray-200 rounded p-1.5 text-[9px] text-gray-900 focus:border-accent"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Certifications CRUD */}
              <div className="bg-white border border-gray-200 p-6 md:p-8 rounded-xl backdrop-blur-md flex flex-col gap-6">
                <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                  <h3 className="text-sm font-semibold tracking-widest uppercase text-accent">CERTIFICATIONS LIST ({certificationsForm.length})</h3>
                  <button
                    type="button"
                    onClick={addCertification}
                    className="text-[10px] font-semibold tracking-widest uppercase text-gray-500 hover:text-gray-900 flex items-center gap-1 bg-white hover:bg-gray-100 px-3 py-1.5 rounded transition-all cursor-pointer"
                  >
                    <Plus size={12} />
                    ADD CERTIFICATE
                  </button>
                </div>

                <div className="flex flex-col gap-4">
                  {certificationsForm.map((cert, ci) => (
                    <div key={ci} className="bg-gray-50 border border-gray-200 p-4 rounded-lg flex flex-col gap-4">
                      <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                        <span className="text-[9px] font-semibold text-accent uppercase">CERTIFICATE #{ci + 1}</span>
                        <button
                          type="button"
                          onClick={() => deleteCertification(ci)}
                          className="text-red-400 hover:text-red-300 bg-red-50 hover:bg-red-100 p-1.5 border border-red-300 rounded transition-all cursor-pointer"
                          title="Delete Certificate"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[9px] font-semibold tracking-widest text-gray-400 uppercase">CERTIFICATE TITLE</label>
                          <input
                            type="text"
                            value={cert.title}
                            onChange={(e) => handleCertChange(ci, 'title', e.target.value.toUpperCase())}
                            className="bg-white border border-gray-200 rounded p-2 text-xs font-semibold tracking-widest uppercase text-gray-900 focus:border-accent"
                            required
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[9px] font-semibold tracking-widest text-gray-400 uppercase">ISSUING AUTHORITY</label>
                          <input
                            type="text"
                            value={cert.issuer}
                            onChange={(e) => handleCertChange(ci, 'issuer', e.target.value.toUpperCase())}
                            className="bg-white border border-gray-200 rounded p-2 text-xs font-semibold tracking-widest uppercase text-gray-900 focus:border-accent"
                            required
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[9px] font-semibold tracking-widest text-gray-400 uppercase">ISSUE YEAR</label>
                          <input
                            type="text"
                            value={cert.year}
                            onChange={(e) => handleCertChange(ci, 'year', e.target.value.toUpperCase())}
                            className="bg-white border border-gray-200 rounded p-2 text-xs font-semibold tracking-widest uppercase text-gray-900 focus:border-accent"
                            required
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-semibold tracking-widest text-gray-400 uppercase">VERIFICATION LINK (OPTIONAL)</label>
                        <input
                          type="url"
                          value={cert.link}
                          onChange={(e) => handleCertChange(ci, 'link', e.target.value)}
                          className="bg-white border border-gray-200 rounded p-2 text-xs text-gray-900 focus:border-accent"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {certificationsForm.length === 0 && (
                  <div className="text-center py-10 bg-gray-100 border border-gray-200 rounded-lg">
                    <p className="text-xs text-gray-300 tracking-widest uppercase">NO CERTIFICATIONS RECORDED.</p>
                  </div>
                )}
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-accent hover:bg-accent/90 text-white font-semibold px-6 py-3.5 rounded-lg text-xs tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-accent/10"
                >
                  <Save size={14} />
                  SAVE CREDENTIALS
                </button>
              </div>
            </form>
          )}
        </main>
      </div>
    </div>
  )
}
