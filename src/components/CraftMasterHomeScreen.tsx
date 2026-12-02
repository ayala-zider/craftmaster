import { useState, useRef } from 'react'
import type { Course } from '../types/course'

/**
 * Props for CraftMasterHomeScreen component.
 * We provide dynamic inputs with clean defaults (no mock data).
 */
export interface CraftMasterHomeScreenProps {
  userName?: string
  isNewUser?: boolean
  userStars?: number
  streakDays?: number
  quote?: string
  recentCourses?: Course[]
  trendingCrafts?: Course[]
  onNavigate?: (tab: 'home' | 'courses' | 'my-courses') => void
  onSignOut?: () => void
  onCourseClick?: (courseId: string) => void
}

/**
 * CraftMasterHomeScreen
 * 
 * Direct, faithful React conversion of `craft_master_home_screen/code.html`.
 * Features:
 *  1. Top App Bar with palette brand icon and stars status button (clickable logo navigates home)
 *  2. Personalized Greeting & Studio Quote
 *  3. Cute Rewards Bar & Star Track (with progress bar)
 *  4. Horizontal Carousel for Recently Started Courses with smooth prev/next controls, dots, and clickable cards
 *  5. Category Filter Pills (All Studio, Origami, Pottery & Clay, Yarn & Weaving, Botanicals)
 *  6. Bento Grid for Trending Crafts (filterable by active category tag, clickable cards to open course page)
 *  7. Bottom Navigation Bar with active tab indicator matching GEMINI.md requirements
 */
export function CraftMasterHomeScreen({
  userName = 'Crafter',
  isNewUser = false,
  userStars = 0,
  streakDays = 0,
  quote = 'Every great craft begins with a single step. Keep creating!',
  recentCourses = [],
  trendingCrafts = [],
  onNavigate,
  onSignOut,
  onCourseClick,
}: CraftMasterHomeScreenProps) {
  // State for the currently selected craft category pill
  const [selectedCategory, setSelectedCategory] = useState<string>('All Studio')

  // State for the bottom navigation bar active tab ('home', 'courses', or 'my-courses')
  const [activeTab, setActiveTab] = useState<'home' | 'courses' | 'my-courses'>('home')

  // State for toggling favorite hearts on trending cards
  const [favorites, setFavorites] = useState<{ [key: string]: boolean }>({})

  // Reference for programmatic carousel scrolling
  const carouselRef = useRef<HTMLDivElement>(null)

  // Current active slide index in the carousel
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0)

  // Scroll carousel to previous course card
  const scrollPrev = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -290, behavior: 'smooth' })
    }
  }

  // Scroll carousel to next course card
  const scrollNext = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 290, behavior: 'smooth' })
    }
  }

  // Scroll directly to a specific slide by index
  const scrollToSlide = (index: number) => {
    if (carouselRef.current) {
      const cardWidth = 290
      carouselRef.current.scrollTo({ left: index * cardWidth, behavior: 'smooth' })
      setActiveSlideIndex(index)
    }
  }

  // Track scroll position to update dot indicator
  const handleCarouselScroll = () => {
    if (carouselRef.current) {
      const scrollLeft = carouselRef.current.scrollLeft
      const cardWidth = 290
      const newIndex = Math.round(scrollLeft / cardWidth)
      setActiveSlideIndex(newIndex)
    }
  }

  // Toggle favorite helper
  const toggleFavorite = (cardId: string) => {
    setFavorites((prev) => ({
      ...prev,
      [cardId]: !prev[cardId],
    }))
  }

  // Handle bottom navigation tab click
  const handleTabClick = (tab: 'home' | 'courses' | 'my-courses') => {
    setActiveTab(tab)
    if (onNavigate) {
      onNavigate(tab)
    }
  }

  // Categories list including Origami matching user requirements
  const categories = [
    'All Studio',
    'Origami',
    'Pottery & Clay',
    'Yarn & Weaving',
    'Botanicals',
  ]

  // Filter trending crafts according to selectedCategory tag
  const filteredTrending = trendingCrafts.filter((craft) => {
    if (selectedCategory === 'All Studio') return true
    const targetTag = selectedCategory.toLowerCase()
    return (
      craft.category.toLowerCase().includes(targetTag) ||
      craft.tags.some(
        (t) =>
          t.toLowerCase().includes(targetTag) || targetTag.includes(t.toLowerCase())
      )
    )
  })

  // Level starts at Level 1 for a new account (0 stars) and goes up by 1 each time a course is finished
  const currentLevel = userStars + 1
  const levelTitles = ['New Crafter', 'Paper Folder', 'Thread Weaver', 'Clay Sculptor', 'Master Crafter']
  const currentLevelTitle = levelTitles[Math.min(userStars, levelTitles.length - 1)]

  // Progress bar tracks the most recent started project (0% when no project is started)
  const mostRecentCourse = recentCourses[0]
  const recentProgress = mostRecentCourse ? Math.min(100, Math.max(0, mostRecentCourse.progress ?? 0)) : 0

  // Course click handler: navigates to course insight view
  const handleCourseSelect = (courseId: string) => {
    if (onCourseClick) {
      onCourseClick(courseId)
    } else {
      handleTabClick('courses')
    }
  }

  return (
    // Outer Mobile Viewport Shell (matches exact max-w-[430px] from Stitch prototype)
    <div className="w-full max-w-[430px] min-h-screen sm:min-h-[920px] bg-background text-on-surface flex flex-col relative overflow-hidden sm:rounded-3xl soft-tactile-shadow">
      
      {/* 1. Top App Bar */}
      <header className="sticky top-0 z-40 bg-surface dark:bg-inverse-surface shadow-sm dark:shadow-none">
        <div className="flex justify-between items-center w-full px-space-md max-w-[430px] mx-auto py-space-sm">
          {/* Logo & Brand title: Clicking transfers to Home screen */}
          <button
            type="button"
            onClick={() => handleTabClick('home')}
            className="flex items-center gap-space-xs cursor-pointer hover:opacity-85 transition-opacity"
            title="Craft Master Home"
          >
            <div className="w-9 h-9 rounded-full bg-secondary-container flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined" data-icon="palette">
                palette
              </span>
            </div>
            <span className="text-headline-sm font-headline-sm font-bold text-primary dark:text-inverse-primary tracking-tight">
              Craft Master
            </span>
          </button>

          {/* Sign Out Action Button (replaces the star icon in header) */}
          <button
            aria-label="Sign out"
            onClick={onSignOut}
            className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-primary hover:text-[#ba1a1a] hover:bg-[#ffdad6] transition-colors active:scale-95 duration-150 cursor-pointer"
            title="Sign out"
            type="button"
          >
            <span className="material-symbols-outlined text-[20px]" data-icon="logout">
              logout
            </span>
          </button>
        </div>
      </header>

      {/* 2. Main Scrollable Canvas */}
      <main className="flex-1 overflow-y-auto px-space-md pt-space-sm pb-space-4xl flex flex-col gap-space-xl no-scrollbar">
        
        {/* Personalized Greeting & Studio Quote */}
        <section className="flex flex-col gap-space-2xs pt-space-xs">
          <div className="flex items-center justify-between">
            <span className="text-label-md font-label-md text-secondary tracking-wider">
              STUDIO JOURNAL
            </span>
            <span className="px-space-xs py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-label-sm font-label-sm">
              Day {streakDays} Streak
            </span>
          </div>
          {/* First-time account creation shows "Welcome <username>", returning visits show "Welcome back" */}
          <h1 className="text-headline-lg font-headline-lg text-primary tracking-tight">
            {isNewUser ? `Welcome ${userName}!` : `Welcome back, ${userName}!`}
          </h1>
          <p className="text-body-md font-body-md text-on-surface-variant flex items-start gap-1.5 mt-0.5">
            <span
              className="material-symbols-outlined text-primary text-base select-none mt-0.5"
              data-icon="format_quote"
            >
              format_quote
            </span>
            <span>{quote}</span>
          </p>
        </section>

        {/* Cute Rewards Bar & Star Track */}
        <section className="w-full bg-surface-container rounded-2xl p-space-md border border-outline-variant/40 pill-float-shadow">
          <div className="flex items-center justify-between mb-space-xs">
            <div className="flex items-center gap-space-xs">
              <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-on-primary shadow-sm">
                <span
                  className="material-symbols-outlined text-sm"
                  data-icon="star"
                  data-weight="fill"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
              </div>
              <div>
                <div className="text-headline-sm font-headline-sm text-primary leading-tight">
                  {userStars} {userStars === 1 ? 'Star' : 'Stars'} Earned
                </div>
                <div className="text-label-sm font-label-sm text-on-surface-variant">
                  Level {currentLevel}: {currentLevelTitle}
                </div>
              </div>
            </div>
            <div className="text-right">
              <span className="text-label-lg font-label-lg text-primary" dir="ltr">
                Level {currentLevel}
              </span>
            </div>
          </div>

          {/* Custom Star & Most Recent Project Progress Track */}
          <div className="w-full bg-surface-container-high h-3 rounded-full overflow-hidden p-0.5 mt-2 flex items-center">
            <div
              className="bg-primary h-full rounded-full transition-all duration-500 shadow-inner"
              style={{ width: `${recentProgress}%` }}
            ></div>
          </div>
          <div className="mt-space-xs flex justify-between items-center text-label-sm font-label-sm text-secondary">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-xs" data-icon="verified">
                verified
              </span>
              {mostRecentCourse ? `Recent Project: ${mostRecentCourse.title}` : 'No project started yet'}
            </span>
            <span className="font-bold text-primary">{recentProgress}%</span>
          </div>
        </section>

        {/* Horizontal Carousel: Recently Started Courses */}
        <section className="flex flex-col gap-space-sm">
          <div className="flex justify-between items-center">
            <a
              className="inline-flex items-center gap-1 text-headline-sm font-headline-sm text-on-surface hover:text-primary transition-colors group cursor-pointer"
              href="#my-courses"
              onClick={(e) => {
                e.preventDefault()
                handleTabClick('my-courses')
              }}
            >
              <span>Recently Started Courses</span>
              <span
                className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform"
                data-icon="chevron_right"
              >
                chevron_right
              </span>
            </a>

            {/* Show carousel navigation controls only when there are started courses */}
            {recentCourses.length > 0 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={scrollPrev}
                  aria-label="Previous course"
                  className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-primary hover:bg-surface-container-high transition-all active:scale-90 cursor-pointer shadow-xs border border-outline-variant/30"
                  title="Previous"
                >
                  <span className="material-symbols-outlined text-[18px]">chevron_left</span>
                </button>
                <button
                  type="button"
                  onClick={scrollNext}
                  aria-label="Next course"
                  className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-primary hover:bg-surface-container-high transition-all active:scale-90 cursor-pointer shadow-xs border border-outline-variant/30"
                  title="Next"
                >
                  <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                </button>
              </div>
            )}
          </div>

          {recentCourses.length === 0 ? (
            /* Empty state when no courses have been started yet */
            <div className="p-6 text-center bg-surface-container-low rounded-2xl border border-outline-variant/40 flex flex-col items-center gap-2">
              <span className="material-symbols-outlined text-3xl text-primary">
                auto_stories
              </span>
              <p className="text-body-sm font-semibold text-on-surface">
                You haven&apos;t started any courses yet...
              </p>
              {/* Move directly to the Courses catalog so the user can pick a course */}
              <button
                type="button"
                onClick={() => handleTabClick('courses')}
                className="mt-1 px-4 py-1.5 rounded-full bg-primary text-on-primary text-xs font-semibold cursor-pointer active:scale-95 transition-transform shadow-sm"
              >
                Explore Courses
              </button>
            </div>
          ) : (
            <>
              {/* Horizontal Scrollable Carousel Container */}
              <div
                ref={carouselRef}
                onScroll={handleCarouselScroll}
                className="flex gap-space-md overflow-x-auto pb-space-xs no-scrollbar -mx-space-md px-space-md snap-x snap-mandatory scroll-smooth"
              >
                {recentCourses.map((course) => (
                  <article
                    key={course.id}
                    onClick={() => handleCourseSelect(course.id)}
                    className="snap-start shrink-0 w-[280px] h-[170px] bg-surface-container-low rounded-2xl border border-outline-variant/40 flex overflow-hidden soft-tactile-shadow cursor-pointer hover:border-primary/50 hover:shadow-md transition-all active:scale-[0.98] group"
                    title={`Open ${course.title}`}
                  >
                    {/* Left 50% Image Mask */}
                    <div className="w-1/2 h-full relative overflow-hidden bg-surface-container">
                      <img
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        alt={course.alt}
                        src={course.image}
                      />
                      <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-label-sm font-label-sm shadow-sm font-semibold">
                        {course.level}
                      </div>
                    </div>

                    {/* Right 50% Content */}
                    <div className="w-1/2 p-space-sm flex flex-col justify-between bg-surface-container-lowest">
                      <div>
                        <span className="text-label-sm font-label-sm text-secondary uppercase font-semibold">
                          {course.category}
                        </span>
                        <h2 className="text-body-md font-body-md font-bold text-on-surface leading-tight mt-0.5 line-clamp-2 group-hover:text-primary transition-colors">
                          {course.title}
                        </h2>
                        <div className="flex items-center gap-1 text-label-sm font-label-sm text-on-surface-variant mt-1">
                          <span className="material-symbols-outlined text-xs" data-icon="schedule">
                            schedule
                          </span>
                          <span>{course.duration}</span>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-label-sm font-label-sm text-on-surface-variant mb-1">
                          <span>Progress</span>
                          <span className="text-primary font-bold">{course.progress}%</span>
                        </div>
                        <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                          <div
                            className="bg-primary h-full rounded-full transition-all duration-500"
                            style={{ width: `${course.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Carousel dots pagination */}
              <div className="flex justify-center items-center gap-1.5 mt-1">
                {recentCourses.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      activeSlideIndex === idx
                        ? 'w-6 bg-primary'
                        : 'w-2 bg-surface-container-high hover:bg-outline-variant'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </section>

        {/* Category Filter Pills (Filters Trending Crafts by Tag) */}
        <section className="flex gap-2 overflow-x-auto no-scrollbar -mx-space-md px-space-md py-1">
          {categories.map((category) => {
            const isSelected = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-1.5 text-label-md font-label-md shrink-0 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-primary text-on-primary shadow-sm active:scale-95 font-semibold'
                    : 'bg-surface-container text-on-surface-variant border border-outline-variant/50 hover:bg-surface-container-high'
                }`}
              >
                {category}
              </button>
            )
          })}
        </section>

        {/* Trending Crafts Section: Bento Grid (Filtered by selected category tag) */}
        <section className="flex flex-col gap-space-sm pb-space-sm">
          <div className="flex justify-between items-center">
            <h2 className="text-headline-sm font-headline-sm text-on-surface">
              Trending Crafts {selectedCategory !== 'All Studio' && `(${selectedCategory})`}
            </h2>
            <button
              type="button"
              onClick={() => handleTabClick('courses')}
              className="text-label-md font-label-md text-primary font-bold flex items-center hover:underline cursor-pointer"
            >
              Explore All
              <span className="material-symbols-outlined text-sm ml-0.5" data-icon="arrow_forward">
                arrow_forward
              </span>
            </button>
          </div>

          {filteredTrending.length === 0 ? (
            <div className="p-6 text-center bg-surface-container-low rounded-2xl border border-outline-variant/40 flex flex-col items-center gap-2">
              <span className="material-symbols-outlined text-3xl text-primary">filter_alt_off</span>
              <p className="text-body-sm font-semibold text-on-surface">
                No trending crafts found for "{selectedCategory}"
              </p>
              {/* Navigate to the full Courses catalog so the user can browse all crafts */}
              <button
                type="button"
                onClick={() => handleTabClick('courses')}
                className="mt-1 px-3 py-1 rounded-full bg-primary text-on-primary text-xs font-semibold cursor-pointer active:scale-95 transition-transform"
              >
                View all crafts
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-space-sm">
              {filteredTrending.map((craft) => {
                if (craft.isEditorsPick) {
                  return (
                    <article
                      key={craft.id}
                      onClick={() => handleCourseSelect(craft.id)}
                      className="col-span-2 bg-surface-container rounded-2xl p-space-md border border-outline-variant/40 flex items-center justify-between gap-space-md cursor-pointer hover:border-primary/50 hover:shadow-md transition-all active:scale-[0.99] group"
                    >
                      <div className="flex flex-col gap-1 max-w-[200px]">
                        <span className="px-2 py-0.5 bg-primary-fixed text-on-primary-fixed text-label-sm font-label-sm rounded-full w-fit font-semibold">
                          Editor's Pick
                        </span>
                        <h3 className="text-headline-sm font-headline-sm text-primary leading-tight group-hover:underline">
                          {craft.title}
                        </h3>
                        <p className="text-body-sm font-body-sm text-on-surface-variant">
                          {craft.description}
                        </p>
                        <button
                          className="mt-2 bg-primary text-on-primary rounded-full px-3 py-1.5 text-label-md font-label-md font-bold self-start active:scale-95 transition-transform shadow-sm cursor-pointer"
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleCourseSelect(craft.id)
                          }}
                        >
                          Start Workshop
                        </button>
                      </div>
                      <div className="w-24 h-28 rounded-xl overflow-hidden shrink-0 border border-outline-variant/50">
                        <img
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          alt={craft.alt}
                          src={craft.image}
                        />
                      </div>
                    </article>
                  )
                }

                return (
                  <article
                    key={craft.id}
                    onClick={() => handleCourseSelect(craft.id)}
                    className="bg-surface-container-low border border-outline-variant/40 rounded-2xl overflow-hidden flex flex-col soft-tactile-shadow cursor-pointer hover:border-primary/50 hover:shadow-md transition-all active:scale-[0.98] group"
                  >
                    <div className="h-28 w-full relative overflow-hidden bg-surface-container">
                      <img
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        alt={craft.alt}
                        src={craft.image}
                      />
                      <button
                        type="button"
                        aria-label="Add to favorites"
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleFavorite(craft.id)
                        }}
                        className="absolute top-2 right-2 bg-surface/90 backdrop-blur-sm rounded-full p-1 text-primary shadow-xs cursor-pointer active:scale-90 transition-transform"
                      >
                        <span
                          className="material-symbols-outlined text-xs"
                          data-icon="favorite"
                          style={{
                            fontVariationSettings: favorites[craft.id] ? "'FILL' 1" : "'FILL' 0",
                          }}
                        >
                          favorite
                        </span>
                      </button>
                    </div>
                    <div className="p-space-sm flex flex-col justify-between flex-1 bg-surface-container-lowest">
                      <div>
                        <span className="text-label-sm font-label-sm text-secondary font-semibold">
                          {craft.category}
                        </span>
                        <h3 className="text-label-lg font-label-lg text-on-surface line-clamp-1 mt-0.5 group-hover:text-primary transition-colors">
                          {craft.title}
                        </h3>
                        <p className="text-body-sm font-body-sm text-on-surface-variant line-clamp-1">
                          By {craft.author}
                        </p>
                      </div>
                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-outline-variant/30">
                        <span className="text-label-sm font-label-sm text-primary flex items-center gap-0.5">
                          <span
                            className="material-symbols-outlined text-xs"
                            data-icon="star"
                            data-weight="fill"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                          >
                            star
                          </span>
                          {craft.rating} ({craft.reviewsCount})
                        </span>
                        <span className="text-label-sm font-label-sm bg-secondary-fixed text-on-secondary-fixed px-2 py-0.5 rounded-full font-semibold">
                          {craft.lessonsCount} lessons
                        </span>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </section>

      </main>

      {/* 3. Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 w-full z-50 flex justify-around items-center px-space-md py-space-xs max-w-[430px] mx-auto bg-surface dark:bg-inverse-surface shadow-lg dark:shadow-none">
        
        {/* Nav Item 1: Home */}
        <button
          type="button"
          onClick={() => handleTabClick('home')}
          className={`flex flex-col items-center justify-center px-space-md py-space-xs rounded-full transition-all duration-200 cursor-pointer ${
            activeTab === 'home'
              ? 'bg-primary text-on-primary shadow-sm'
              : 'text-on-surface-variant dark:text-surface-variant hover:text-on-surface hover:bg-surface-container-high active:scale-95'
          }`}
        >
          <span
            className="material-symbols-outlined"
            data-icon="home"
            style={{ fontVariationSettings: activeTab === 'home' ? "'FILL' 1" : "'FILL' 0" }}
          >
            home
          </span>
          <span className="text-label-sm font-label-sm font-semibold">Home</span>
        </button>

        {/* Nav Item 2: Courses */}
        <button
          type="button"
          onClick={() => handleTabClick('courses')}
          className={`flex flex-col items-center justify-center px-space-md py-space-xs rounded-full transition-all duration-200 cursor-pointer ${
            activeTab === 'courses'
              ? 'bg-primary text-on-primary shadow-sm'
              : 'text-on-surface-variant dark:text-surface-variant hover:text-on-surface hover:bg-surface-container-high active:scale-95'
          }`}
        >
          <span
            className="material-symbols-outlined"
            data-icon="grid_view"
            style={{ fontVariationSettings: activeTab === 'courses' ? "'FILL' 1" : "'FILL' 0" }}
          >
            grid_view
          </span>
          <span className="text-label-sm font-label-sm font-semibold">Courses</span>
        </button>

        {/* Nav Item 3: My Courses */}
        <button
          type="button"
          onClick={() => handleTabClick('my-courses')}
          className={`flex flex-col items-center justify-center px-space-md py-space-xs rounded-full transition-all duration-200 cursor-pointer ${
            activeTab === 'my-courses'
              ? 'bg-primary text-on-primary shadow-sm'
              : 'text-on-surface-variant dark:text-surface-variant hover:text-on-surface hover:bg-surface-container-high active:scale-95'
          }`}
        >
          <span
            className="material-symbols-outlined"
            data-icon="auto_stories"
            style={{ fontVariationSettings: activeTab === 'my-courses' ? "'FILL' 1" : "'FILL' 0" }}
          >
            auto_stories
          </span>
          <span className="text-label-sm font-label-sm font-semibold">My Courses</span>
        </button>

      </nav>

    </div>
  )
}

