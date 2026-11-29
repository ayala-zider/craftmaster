import { useState } from 'react'
import type { Course } from '../types/course'

/**
 * Props for CraftMasterCoursesScreen component.
 * Allows parent components to receive navigation, course selection, and course creation events.
 */
export interface CraftMasterCoursesScreenProps {
  courses?: Course[]
  onNavigate?: (tab: 'home' | 'courses' | 'my-courses') => void
  onCourseClick?: (courseId: string) => void
  onCreateCourseClick?: () => void
  onAddCourse?: (newCourse: Course) => void
}

/**
 * CraftMasterCoursesScreen
 * 
 * Direct, faithful React conversion of `craft_master_courses_screen/code.html`.
 * Features:
 *  1. Top app bar with palette icon, title, stars badge (142), and notification bell
 *  2. Search bar with plus (+) action button to open Create Course screen
 *  3. Quick category filter pills (All, Origami, Ceramics, Macramé, Paper Craft, Embroidery)
 *  4. "Become a Master Host" creator banner
 *  5. 50/50 Course card list with difficulty badges (Beginner, Intermediate, Master), author, duration, and forward navigation
 *  6. Create New Course pop-up modal dialog with form inputs (Title, Difficulty, Pitch, Syllabus, Tags, Creator toggle)
 *  7. Bottom navigation bar with "Courses" highlighted as active
 */
export function CraftMasterCoursesScreen({
  courses = [],
  onNavigate,
  onCourseClick,
  onCreateCourseClick,
  onAddCourse,
}: CraftMasterCoursesScreenProps) {
  // Search query text state
  const [searchQuery, setSearchQuery] = useState<string>('')

  // Active category filter state (default 'All')
  const [selectedFilter, setSelectedFilter] = useState<string>('All')

  // Create course modal open/close state
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)

  // Active bottom navigation tab (defaults to 'courses' on this screen)
  const [activeTab, setActiveTab] = useState<'home' | 'courses' | 'my-courses'>('courses')

  // Modal form states (starts empty without mock data)
  const [newTitle, setNewTitle] = useState<string>('')
  const [newDifficulty, setNewDifficulty] = useState<'beginner' | 'intermediate' | 'master'>('beginner')
  const [newPitch, setNewPitch] = useState<string>('')
  const [newContent, setNewContent] = useState<string>('')
  const [tags, setTags] = useState<string[]>([])
  const [tagError, setTagError] = useState<string>('')
  const [customTagInput, setCustomTagInput] = useState<string>('')
  const [isCreatorBadgeOn, setIsCreatorBadgeOn] = useState<boolean>(true)

  // Quick filter categories matching original HTML
  const filterCategories = [
    'All',
    'Origami',
    'Ceramics',
    'Macramé',
    'Paper Craft',
    'Embroidery',
  ]

  // Filter dynamic courses by selected tag and search query
  const filteredCourses = courses.filter((course) => {
    // Tag matching: matches category or any item in tags array
    const matchesTag =
      selectedFilter === 'All' ||
      course.category.toLowerCase() === selectedFilter.toLowerCase() ||
      course.tags.some((tag) => tag.toLowerCase() === selectedFilter.toLowerCase())

    // Search query matching
    const query = searchQuery.trim().toLowerCase()
    const matchesSearch =
      query === '' ||
      course.title.toLowerCase().includes(query) ||
      course.author.toLowerCase().includes(query) ||
      course.category.toLowerCase().includes(query) ||
      course.tags.some((tag) => tag.toLowerCase().includes(query))

    return matchesTag && matchesSearch
  })

    return matchesTag && matchesSearch
  })

  // Handle bottom navigation tab switch
  const handleTabClick = (tab: 'home' | 'courses' | 'my-courses') => {
    setActiveTab(tab)
    if (onNavigate) {
      onNavigate(tab)
    }
  }

  // Toggle tag helper: adds or removes a tag and clears validation error
  const toggleTag = (tag: string) => {
    setTagError('')
    if (tags.includes(tag)) {
      setTags((prev) => prev.filter((t) => t !== tag))
    } else {
      setTags((prev) => [...prev, tag])
    }
  }

  // Add custom tag helper
  const handleAddCustomTag = () => {
    const trimmed = customTagInput.trim()
    if (!trimmed) return
    if (!tags.includes(trimmed)) {
      setTags((prev) => [...prev, trimmed])
      setTagError('')
    }
    setCustomTagInput('')
  }

  // Handle course creation form submission with mandatory tag check
  const handlePublishCourse = (e: React.FormEvent) => {
    e.preventDefault()

    // Enforce mandatory tag selection
    if (tags.length === 0) {
      setTagError('Please pick at least one tag for the workshop.')
      return
    }

    // Build new dynamic course object
    const createdCourse: Course = {
      id: `course-${Date.now()}`,
      title: newTitle.trim() || 'Untitled Craft Workshop',
      author: 'You',
      category: tags[0] || 'Craft',
      tags: [...tags],
      level:
        newDifficulty === 'master'
          ? 'Master'
          : newDifficulty === 'intermediate'
          ? 'Intermediate'
          : 'Beginner',
      duration: '45m',
      image:
        'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=600&q=80',
      alt: newTitle.trim() || 'Handmade craft project',
      description: newPitch.trim(),
      progress: 0,
      stars: 3,
      createdAt: Date.now(),
    }

    // Notify parent to add the course dynamically
    if (onAddCourse) {
      onAddCourse(createdCourse)
    }


    // Enforce mandatory tag selection
    if (tags.length === 0) {
      setTagError('Please pick at least one tag for the workshop.')
      return
    }

    // Build new dynamic course object
    const createdCourse: Course = {
      id: `course-${Date.now()}`,
      title: newTitle.trim() || 'Untitled Craft Workshop',
      author: 'You',
      category: tags[0] || 'Craft',
      tags: [...tags],
      level:
        newDifficulty === 'master'
          ? 'Master'
          : newDifficulty === 'intermediate'
          ? 'Intermediate'
          : 'Beginner',
      duration: '45m',
      image:
        'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=600&q=80',
      alt: newTitle.trim() || 'Handmade craft project',
      description: newPitch.trim(),
      progress: 0,
      stars: 3,
      createdAt: Date.now(),
    }

    // Notify parent to add the course dynamically
    if (onAddCourse) {
      onAddCourse(createdCourse)
    }

    // Close modal after publishing
    setIsModalOpen(false)
    // Clear inputs
    setNewTitle('')
    setNewPitch('')
    setNewContent('')
    setTags([])
    setTagError('')
  }

  // Remove tag helper
  const removeTag = (tagToRemove: string) => {
    setTags((prev) => prev.filter((t) => t !== tagToRemove))
  }

  return (
    // Outer Mobile Shell (max-w-[430px])
    <div className="w-full max-w-[430px] min-h-screen bg-background relative flex flex-col shadow-[0_12px_40px_rgba(110,80,60,0.12)] border-x border-outline-variant/30 sm:rounded-3xl overflow-hidden">
      
      {/* 1. Top App Bar */}
      <header className="sticky top-0 z-40 bg-surface shadow-sm transition-transform">
        <div className="flex justify-between items-center w-full px-space-md py-space-sm max-w-[430px] mx-auto">
          {/* Logo & Brand title: Clicking transfers to Home screen */}
          <button
            type="button"
            onClick={() => handleTabClick('home')}
            className="flex items-center gap-space-xs cursor-pointer hover:opacity-85 transition-opacity"
            title="Craft Master Home"
          >
            <span className="material-symbols-outlined text-primary text-[28px]" data-icon="palette">
              palette
            </span>
            <span className="text-headline-sm font-headline-sm font-bold text-primary tracking-tight">
              Craft Master
            </span>
          </button>

          <div className="flex items-center gap-space-xs">
            {/* Star reward badge tracker */}
            <div className="flex items-center gap-1 bg-surface-container px-space-xs py-1 rounded-full border border-outline-variant/40">
              <span
                className="material-symbols-outlined text-primary text-[18px]"
                data-icon="stars"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                stars
              </span>
              <span className="text-label-md font-label-md text-primary font-bold">142</span>
            </div>

            {/* Notification button */}
            <button
              type="button"
              aria-label="Notifications"
              className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-surface-container transition-all active:scale-95 text-on-surface-variant cursor-pointer"
            >
              <span className="material-symbols-outlined" data-icon="notifications">
                notifications
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. Main Content Flow */}
      <main className="flex-1 px-space-md pt-space-md pb-28 flex flex-col gap-space-lg">
        
        {/* Header Search & Create New Button */}
        <section className="flex flex-col gap-space-md">
          <div className="flex items-center gap-space-xs">
            {/* Search Input Pill */}
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
                <span className="material-symbols-outlined text-[20px]" data-icon="search">
                  search
                </span>
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search crafts, stitches, clay..."
                className="w-full pl-10 pr-4 py-2.5 bg-surface text-on-surface text-body-md font-body-md rounded-full border border-outline-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder:text-on-surface-variant/60 shadow-sm transition-all"
              />
            </div>

            {/* Circular Plus (+) Button to open Create Course Screen */}
            <button
              type="button"
              id="openModalBtn"
              title="Create New Course"
              onClick={() => {
                if (onCreateCourseClick) {
                  onCreateCourseClick()
                } else {
                  setIsModalOpen(true)
                }
              }}
              className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-[0_4px_14px_rgba(190,129,110,0.35)] hover:scale-105 active:scale-95 transition-all shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[24px]" data-icon="add">
                add
              </span>
            </button>
          </div>

          {/* Filter Pills Scrollable Row */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 -mx-space-md px-space-md">
            {filterCategories.map((filter) => {
              const isSelected = selectedFilter === filter
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-4 py-1.5 rounded-full text-label-md font-label-md shrink-0 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'bg-surface text-on-surface-variant border border-outline-variant hover:bg-surface-container'
                  }`}
                >
                  {filter}
                </button>
              )
            })}
          </div>
        </section>

        {/* Interactive Banner: "Become a Master Host" */}
        <section className="bg-surface-container rounded-lg p-space-md border border-outline-variant/60 flex items-center justify-between shadow-[0_4px_14px_-2px_rgba(110,80,60,0.08)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-tertiary/20 text-tertiary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[22px]" data-icon="auto_awesome">
                auto_awesome
              </span>
            </div>
            <div>
              <h4 className="text-label-lg font-label-lg text-on-surface leading-tight">
                Become a Master Host
              </h4>
              <p className="text-body-sm font-body-sm text-on-surface-variant">
                Launch your workshop in 3 steps
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              if (onCreateCourseClick) {
                onCreateCourseClick()
              } else {
                setIsModalOpen(true)
              }
            }}
            className="px-3 py-1.5 rounded-full bg-surface text-primary border border-primary/30 text-label-sm font-label-sm hover:bg-primary hover:text-on-primary transition-all shrink-0 cursor-pointer"
          >
            Create
          </button>
        </section>

        {/* Section Title with Course Count */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2">
            <h2 className="text-headline-md font-headline-md text-on-surface font-bold tracking-tight">
              Explore Workshops
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-label-sm font-label-sm font-bold">
              {filteredCourses.length} {filteredCourses.length === 1 ? 'Course' : 'Courses'}
            </span>
          </div>
          <button
            type="button"
            className="text-tertiary flex items-center gap-0.5 text-label-md font-label-md hover:underline cursor-pointer"
          >
            <span>Sort by: Top Rated</span>
            <span className="material-symbols-outlined text-[16px]" data-icon="expand_more">
              expand_more
            </span>
          </button>
        </div>

        {/* 50/50 Square Layout Course Cards Stack */}
        <section className="flex flex-col gap-space-md">
          {courses.length === 0 ? (
            /* Clean Empty State when no courses have been created yet */
            <div className="p-8 text-center bg-surface-container-low rounded-2xl border border-outline-variant/40 flex flex-col items-center gap-2">
              <span className="material-symbols-outlined text-4xl text-primary">draw</span>
              <h3 className="text-label-lg font-bold text-on-surface">No workshops created yet</h3>
              <p className="text-body-sm text-on-surface-variant max-w-[280px]">
                Ready to share your creativity? Click below or tap the plus (+) button above to create your first workshop!
              </p>
              <button
                type="button"
                onClick={() => {
                  if (onCreateCourseClick) {
                    onCreateCourseClick()
                  } else {
                    setIsModalOpen(true)
                  }
                }}
                className="mt-2 px-5 py-2 rounded-full bg-primary text-on-primary text-label-md font-semibold cursor-pointer active:scale-95 transition-transform shadow-sm"
              >
                Create New Workshop
              </button>
            </div>
          ) : filteredCourses.length === 0 ? (
            /* Filter empty state when search or tag doesn't match */
            <div className="p-8 text-center bg-surface-container-low rounded-2xl border border-outline-variant/40 flex flex-col items-center gap-2">
              <span className="material-symbols-outlined text-4xl text-primary">search_off</span>
              <h3 className="text-label-lg font-bold text-on-surface">No workshops found</h3>
              <p className="text-body-sm text-on-surface-variant max-w-[280px]">
                No courses match the tag "{selectedFilter}"{searchQuery && ` and search "${searchQuery}"`}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedFilter('All')
                  setSearchQuery('')
                }}
                className="mt-2 px-4 py-1.5 rounded-full bg-primary text-on-primary text-label-md font-semibold cursor-pointer active:scale-95 transition-transform"
              >
                Show all workshops
              </button>
            </div>
          ) : (
            filteredCourses.map((course) => (
              <article
                key={course.id}
                onClick={() => onCourseClick && onCourseClick(course.id)}
                className="bg-surface rounded-lg overflow-hidden border border-outline-variant shadow-[0_4px_14px_-2px_rgba(110,80,60,0.08)] hover:shadow-md transition-all flex flex-row h-44 cursor-pointer group active:scale-[0.99]"
                title={`View ${course.title}`}
              >
                {/* Left 50% Image Square */}
                <div className="w-1/2 relative bg-surface-container overflow-hidden">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    alt={course.alt || course.title}
                    src={course.image || 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=600&q=80'}
                  />
                  <div className="absolute top-2 left-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-surface/90 backdrop-blur-sm text-on-surface text-label-sm font-label-sm border border-outline-variant/50 font-semibold">
                      {course.category}
                    </span>
                  </div>
                </div>

                {/* Right 50% Info Content */}
                <div className="w-1/2 p-3.5 flex flex-col justify-between bg-surface">
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-label-sm font-label-sm font-bold inline-flex items-center gap-1">
                        {course.level}
                        <span className="inline-flex items-center text-primary text-[11px] font-bold">
                          <span
                            className="material-symbols-outlined text-[13px]"
                            data-icon="star"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                          >
                            star
                          </span>{' '}
                          {course.stars ?? 5}
                        </span>
                      </span>
                    </div>
                    <h3 className="text-headline-sm font-headline-sm text-on-surface line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-body-sm font-body-sm text-on-surface-variant mt-0.5 flex items-center gap-1">
                      <span
                        className="material-symbols-outlined text-[14px] text-tertiary"
                        data-icon="person"
                      >
                        person
                      </span>
                      {course.author}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-outline-variant/30 flex items-center justify-between">
                    <span className="text-label-sm font-label-sm text-on-surface-variant flex items-center gap-0.5">
                      <span className="material-symbols-outlined text-[13px]" data-icon="schedule">
                        schedule
                      </span>{' '}
                      {course.duration}
                    </span>
                    <button
                      type="button"
                      aria-label="View course"
                      className="w-7 h-7 rounded-full bg-primary/15 text-primary flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors cursor-pointer group-hover:bg-primary group-hover:text-on-primary"
                    >
                      <span
                        className="material-symbols-outlined text-[16px]"
                        data-icon="arrow_forward"
                      >
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </section>

      </main>

      {/* 3. Create Course Pop-up Modal */}
      {isModalOpen && (
        <div
          id="createCourseModal"
          className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-on-surface/40 backdrop-blur-xs transition-opacity"
        >
          <div className="w-full max-w-[430px] bg-surface rounded-t-2xl sm:rounded-2xl border border-outline-variant shadow-2xl p-space-lg flex flex-col gap-space-md max-h-[85vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-2 border-b border-outline-variant/40">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/15 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]" data-icon="edit_note">
                    edit_note
                  </span>
                </div>
                <div>
                  <h3 className="text-headline-sm font-headline-sm font-bold text-on-surface">
                    Create New Course
                  </h3>
                  <p className="text-body-sm font-body-sm text-on-surface-variant">
                    Fill in the mandatory workshop details
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" data-icon="close">
                  close
                </span>
              </button>
            </div>

            {/* Mandatory Fields Form */}
            <form onSubmit={handlePublishCourse} className="flex flex-col gap-space-sm">
              {/* Field 1: Title */}
              <div className="flex flex-col gap-1">
                <label className="text-label-md font-label-md text-on-surface flex items-center justify-between">
                  <span>
                    Title <span className="text-primary">*</span>
                  </span>
                  <span className="text-label-sm font-label-sm text-on-surface-variant/60">Required</span>
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Master Botanical Ceramic Stamps"
                  className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              {/* Field 2: Difficulty Level */}
              <div className="flex flex-col gap-1">
                <label className="text-label-md font-label-md text-on-surface">
                  Difficulty <span className="text-primary">*</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <label
                    onClick={() => setNewDifficulty('beginner')}
                    className={`cursor-pointer border rounded-DEFAULT p-2 flex flex-col items-center gap-1 bg-surface-container-lowest transition-all ${
                      newDifficulty === 'beginner' ? 'border-primary ring-2 ring-primary/20' : 'border-outline-variant hover:border-primary'
                    }`}
                  >
                    <span className="text-label-sm font-label-sm text-on-surface font-bold">Beginner</span>
                    <span className="text-[11px] font-bold text-primary flex items-center gap-0.5">
                      <span className="material-symbols-outlined text-[12px]" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>
                        star
                      </span>{' '}
                      2
                    </span>
                  </label>

                  <label
                    onClick={() => setNewDifficulty('intermediate')}
                    className={`cursor-pointer border rounded-DEFAULT p-2 flex flex-col items-center gap-1 bg-surface-container-lowest transition-all ${
                      newDifficulty === 'intermediate' ? 'border-primary ring-2 ring-primary/20' : 'border-outline-variant hover:border-primary'
                    }`}
                  >
                    <span className="text-label-sm font-label-sm text-on-surface font-bold">Intermediate</span>
                    <span className="text-[11px] font-bold text-primary flex items-center gap-0.5">
                      <span className="material-symbols-outlined text-[12px]" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>
                        star
                      </span>{' '}
                      5
                    </span>
                  </label>

                  <label
                    onClick={() => setNewDifficulty('master')}
                    className={`cursor-pointer border rounded-DEFAULT p-2 flex flex-col items-center gap-1 bg-surface-container-lowest transition-all ${
                      newDifficulty === 'master' ? 'border-primary ring-2 ring-primary/20' : 'border-outline-variant hover:border-primary'
                    }`}
                  >
                    <span className="text-label-sm font-label-sm text-on-surface font-bold">Master</span>
                    <span className="text-[11px] font-bold text-primary flex items-center gap-0.5">
                      <span className="material-symbols-outlined text-[12px]" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>
                        star
                      </span>{' '}
                      8
                    </span>
                  </label>
                </div>
              </div>

              {/* Field 3: Intro Pitch */}
              <div className="flex flex-col gap-1">
                <label className="text-label-md font-label-md text-on-surface flex items-center justify-between">
                  <span>
                    Intro Pitch <span className="text-primary">*</span>
                  </span>
                  <span className="text-label-sm font-label-sm text-on-surface-variant/60">Short summary</span>
                </label>
                <input
                  type="text"
                  required
                  value={newPitch}
                  onChange={(e) => setNewPitch(e.target.value)}
                  placeholder="A gentle 30-minute creative sanctuary for beginners..."
                  className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              {/* Field 4: Course Content & Modules */}
              <div className="flex flex-col gap-1">
                <label className="text-label-md font-label-md text-on-surface">
                  Course Content &amp; Modules <span className="text-primary">*</span>
                </label>
                <textarea
                  required
                  rows={2}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Outline steps, clay preparation, carving techniques..."
                  className="w-full px-3.5 py-2 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant text-body-md font-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                ></textarea>
              </div>

              {/* Field 5: Tags (Mandatory Selection) */}
              <div className="flex flex-col gap-1.5">
                <label className="text-label-md font-label-md text-on-surface flex items-center justify-between">
                  <span>
                    Tags <span className="text-primary">*</span>
                  </span>
                  <span className="text-label-sm font-label-sm text-primary font-bold">
                    Mandatory (Pick at least 1)
                  </span>
                </label>

                <div
                  className={`p-3 rounded-DEFAULT bg-surface-container-lowest border transition-colors flex flex-col gap-2 ${
                    tagError ? 'border-red-500 ring-1 ring-red-500/30' : 'border-outline-variant'
                  }`}
                >
                  {/* Quick-Pick Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {filterCategories
                      .filter((c) => c !== 'All')
                      .map((tag) => {
                        const isPicked = tags.includes(tag)
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => toggleTag(tag)}
                            className={`px-3 py-1 rounded-full text-label-sm font-label-sm flex items-center gap-1 transition-all cursor-pointer ${
                              isPicked
                                ? 'bg-primary text-on-primary shadow-xs font-bold'
                                : 'bg-surface text-on-surface-variant border border-outline-variant hover:border-primary'
                            }`}
                          >
                            <span className="material-symbols-outlined text-[13px]">
                              {isPicked ? 'check' : 'add'}
                            </span>
                            {tag}
                          </button>
                        )
                      })}
                  </div>

                  {/* Custom Tag Input */}
                  <div className="flex gap-1.5 pt-2 border-t border-outline-variant/30 items-center">
                    <input
                      type="text"
                      value={customTagInput}
                      onChange={(e) => setCustomTagInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault()
                          handleAddCustomTag()
                        }
                      }}
                      placeholder="Add custom tag..."
                      className="flex-1 px-3 py-1.5 text-body-sm font-body-sm rounded-full bg-surface border border-outline-variant/60 focus:outline-none focus:border-primary text-on-surface placeholder:text-on-surface-variant/60"
                    />
                    <button
                      type="button"
                      onClick={handleAddCustomTag}
                      className="px-3.5 py-1.5 rounded-full bg-surface-container text-primary hover:bg-primary hover:text-on-primary text-label-sm font-label-sm font-bold border border-primary/30 transition-all cursor-pointer"
                    >
                      + Add
                    </button>
                  </div>

                  {/* Selected Tags List */}
                  {tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1.5 border-t border-outline-variant/30 items-center">
                      <span className="text-[11px] text-on-surface-variant font-medium">Selected:</span>
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 bg-primary/10 text-primary rounded-full text-label-sm font-label-sm font-semibold flex items-center gap-1"
                        >
                          {tag}
                          <span
                            onClick={() => removeTag(tag)}
                            className="material-symbols-outlined text-[12px] cursor-pointer hover:text-red-600"
                            title={`Remove ${tag}`}
                          >
                            close
                          </span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Validation Error */}
                {tagError && (
                  <p className="text-xs text-red-600 font-semibold flex items-center gap-1 mt-0.5">
                    <span className="material-symbols-outlined text-[15px]">error</span>
                    {tagError}
                  </p>
                )}
              </div>

              {/* Field 6: Creator Toggle */}
              <div className="p-3 bg-surface-container rounded-DEFAULT border border-outline-variant flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-label-md font-label-md text-on-surface">Creator Profile Badge</span>
                  <span className="text-label-sm font-label-sm text-on-surface-variant">Feature on public community feed</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isCreatorBadgeOn}
                    onChange={(e) => setIsCreatorBadgeOn(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-outline-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              {/* Sticky Submit / Cancel Buttons */}
              <div className="sticky bottom-0 -mx-space-lg px-space-lg pt-3 pb-3 bg-surface/95 backdrop-blur-md border-t border-outline-variant/40 flex gap-2 z-20 mt-2 shadow-[0_-4px_14px_rgba(0,0,0,0.06)]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 rounded-full border border-outline-variant bg-surface text-on-surface font-label-md text-label-md hover:bg-surface-container transition-all cursor-pointer font-bold flex items-center justify-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                  <span>Cancel</span>
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-full bg-primary text-on-primary font-label-md text-label-md font-bold shadow-[0_6px_18px_rgba(190,129,110,0.28)] hover:brightness-105 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>Publish Course</span>
                  <span className="material-symbols-outlined text-[18px]" data-icon="rocket_launch">
                    rocket_launch
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 w-full z-50 flex justify-around items-center px-space-md py-space-xs max-w-[430px] mx-auto bg-surface shadow-lg">
        {/* Home (Inactive) */}
        <button
          type="button"
          onClick={() => handleTabClick('home')}
          className={`flex flex-col items-center justify-center px-space-md py-space-xs transition-all duration-200 cursor-pointer ${
            activeTab === 'home'
              ? 'bg-primary text-on-primary rounded-full'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span
            className="material-symbols-outlined text-[24px]"
            data-icon="home"
            style={{ fontVariationSettings: activeTab === 'home' ? "'FILL' 1" : "'FILL' 0" }}
          >
            home
          </span>
          <span className="text-label-sm font-label-sm mt-0.5">Home</span>
        </button>

        {/* Courses (ACTIVE - Red Brick Pill Highlight) */}
        <button
          type="button"
          onClick={() => handleTabClick('courses')}
          className={`flex flex-col items-center justify-center px-space-md py-space-xs transition-all duration-200 cursor-pointer ${
            activeTab === 'courses'
              ? 'bg-primary text-on-primary rounded-full'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span
            className="material-symbols-outlined text-[24px]"
            data-icon="grid_view"
            style={{ fontVariationSettings: activeTab === 'courses' ? "'FILL' 1" : "'FILL' 0" }}
          >
            grid_view
          </span>
          <span className="text-label-sm font-label-sm mt-0.5">Courses</span>
        </button>

        {/* My Courses (Inactive) */}
        <button
          type="button"
          onClick={() => handleTabClick('my-courses')}
          className={`flex flex-col items-center justify-center px-space-md py-space-xs transition-all duration-200 cursor-pointer ${
            activeTab === 'my-courses'
              ? 'bg-primary text-on-primary rounded-full'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span
            className="material-symbols-outlined text-[24px]"
            data-icon="auto_stories"
            style={{ fontVariationSettings: activeTab === 'my-courses' ? "'FILL' 1" : "'FILL' 0" }}
          >
            auto_stories
          </span>
          <span className="text-label-sm font-label-sm mt-0.5">My Courses</span>
        </button>
      </nav>

    </div>
  )
}

