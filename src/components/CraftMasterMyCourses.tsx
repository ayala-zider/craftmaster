import { useState } from 'react'
import type { Course } from '../types/course'

/**
 * Props for CraftMasterMyCourses component.
 * Allows parent components to supply enrolled courses, stars, streak, and navigation callbacks.
 */
export interface CraftMasterMyCoursesProps {
  courses?: Course[]
  userStars?: number
  streakDays?: number
  onNavigate?: (tab: 'home' | 'courses' | 'my-courses') => void
  onContinueCourse?: (courseId: string) => void
}

/**
 * CraftMasterMyCourses
 * 
 * Direct, faithful React conversion of `craft_master_my_courses/code.html`.
 * Features:
 *  1. Top app bar with palette logo, "Craft Master" title, and user stars badge
 *  2. Header showing "My Courses" with an active pulse indicator and active courses count
 *  3. Daily Craft Streak card with flame icon and accumulated points badge
 *  4. List of in-progress course cards (or empty state when none are started)
 *  5. Creative Checkpoint educational tip card
 *  6. Bottom navigation bar with "My Courses" highlighted as the active tab
 */
export function CraftMasterMyCourses({
  courses = [],
  userStars = 0,
  streakDays = 0,
  onNavigate,
  onContinueCourse,
}: CraftMasterMyCoursesProps) {
  // Active bottom navigation tab (defaults to 'my-courses' on this screen)
  const [activeTab, setActiveTab] = useState<'home' | 'courses' | 'my-courses'>('my-courses')

  // Selected tag filter (defaults to 'All')
  const [selectedFilter, setSelectedFilter] = useState<string>('All')

  // Available filter tags
  const filterTags = [
    'All',
    'Origami',
    'Pottery & Clay',
    'Fiber Arts',
    'Watercolor',
  ]

  // Filter dynamic in-progress courses by active tag
  const filteredCourses = courses.filter((course) => {
    if (selectedFilter === 'All') return true
    const target = selectedFilter.toLowerCase()
    return (
      course.category.toLowerCase().includes(target) ||
      course.tags.some(
        (t) => t.toLowerCase().includes(target) || target.includes(t.toLowerCase())
      )
    )
  })

  // Handle bottom navigation tab switch
  const handleTabClick = (tab: 'home' | 'courses' | 'my-courses') => {
    setActiveTab(tab)
    if (onNavigate) {
      onNavigate(tab)
    }
  }

  // Handle continue course click
  const handleContinue = (courseId: string) => {
    if (onContinueCourse) {
      onContinueCourse(courseId)
    }
  }

  return (
    // Outer Mobile Shell (max-w-[430px])
    <div className="w-full max-w-[430px] bg-background min-h-screen flex flex-col relative shadow-[0_12px_36px_-6px_rgba(110,80,60,0.18)] sm:rounded-3xl overflow-hidden">
      
      {/* 1. Top App Bar */}
      <header className="bg-surface sticky top-0 z-40 shadow-sm">
        <div className="flex justify-between items-center w-full px-space-md py-space-xs max-w-[430px] mx-auto">
          {/* Logo & Brand title: Clicking transfers to Home screen */}
          <button
            type="button"
            onClick={() => handleTabClick('home')}
            className="flex items-center gap-space-xs cursor-pointer hover:opacity-85 transition-opacity"
            title="Craft Master Home"
          >
            <div className="p-space-xs rounded-full hover:bg-surface-container text-primary transition-transform active:scale-95 flex items-center justify-center">
              <span className="material-symbols-outlined" data-icon="palette">
                palette
              </span>
            </div>
            <span className="text-headline-sm font-headline-sm font-bold text-primary">
              Craft Master
            </span>
          </button>

          {/* Star reward badge showing how many stars the user has */}
          <div
            aria-label={`${userStars} stars earned`}
            title={`${userStars} stars earned`}
            className="flex items-center gap-1 bg-surface-container px-space-sm py-1 rounded-full border border-outline-variant/40 text-primary"
          >
            <span
              className="material-symbols-outlined text-[18px]"
              data-icon="stars"
              data-weight="fill"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              stars
            </span>
            <span className="text-label-md font-label-md font-bold">{userStars}</span>
          </div>
        </div>
      </header>

      {/* 2. Main Content Flow */}
      <main className="flex-1 px-space-md pt-space-md pb-space-4xl flex flex-col gap-space-lg">
        
        {/* Header Title & Active Status */}
        <section className="flex flex-col gap-space-2xs">
          <h1 className="text-headline-lg font-headline-lg text-on-surface">
            My Courses
          </h1>
          <div className="flex items-center gap-space-xs">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <p className="text-body-md font-body-md text-on-surface-variant">
              {filteredCourses.length} {filteredCourses.length === 1 ? 'course' : 'courses'} in progress
            </p>
          </div>
        </section>

        {/* Daily Craft Streak Card */}
        <section className="bg-surface-container-low border border-outline-variant/50 rounded-lg p-space-md shadow-[0_4px_14px_-2px_rgba(110,80,60,0.08)] flex items-center justify-between">
          <div className="flex items-center gap-space-sm">
            <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-secondary">
              <span
                className="material-symbols-outlined"
                data-icon="local_fire_department"
                data-weight="fill"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                local_fire_department
              </span>
            </div>
            <div>
              <p className="text-label-md font-label-md text-secondary">Daily Craft Streak</p>
              <p className="text-body-sm font-body-sm text-on-surface-variant">
                {streakDays} {streakDays === 1 ? 'day' : 'days'} active crafting
              </p>
            </div>
          </div>
          <div className="flex items-center gap-space-2xs bg-surface-container px-space-sm py-space-2xs rounded-full border border-outline-variant/30">
            <span
              className="material-symbols-outlined text-primary text-body-lg"
              data-icon="star"
              data-weight="fill"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              star
            </span>
            <span className="text-label-md font-label-md text-primary font-bold">{userStars} pts</span>
          </div>
        </section>

        {/* Filter Pills Row */}
        <section className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 -mx-space-md px-space-md">
          {filterTags.map((tag) => {
            const isSelected = selectedFilter === tag
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedFilter(tag)}
                className={`px-4 py-1.5 rounded-full text-label-md font-label-md shrink-0 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-primary text-on-primary shadow-sm font-semibold'
                    : 'bg-surface text-on-surface-variant border border-outline-variant hover:bg-surface-container'
                }`}
              >
                {tag}
              </button>
            )
          })}
        </section>

        {/* Courses Cards List */}
        <section className="flex flex-col gap-space-md">
          {courses.length === 0 ? (
            /* Empty state when the user has not started any courses yet */
            <div className="p-8 text-center bg-surface-container-low rounded-2xl border border-outline-variant/40 flex flex-col items-center gap-2">
              <span className="material-symbols-outlined text-4xl text-primary">bookmark_border</span>
              <h3 className="text-label-lg font-bold text-on-surface">No courses started yet</h3>
              <p className="text-body-sm text-on-surface-variant max-w-[280px]">
                Browse the Courses catalog and start a workshop to see your progress here.
              </p>
              <button
                type="button"
                onClick={() => handleTabClick('courses')}
                className="mt-2 px-4 py-1.5 rounded-full bg-primary text-on-primary text-label-md font-semibold cursor-pointer active:scale-95 transition-transform"
              >
                Explore Courses
              </button>
            </div>
          ) : filteredCourses.length === 0 ? (
            <div className="p-8 text-center bg-surface-container-low rounded-2xl border border-outline-variant/40 flex flex-col items-center gap-2">
              <span className="material-symbols-outlined text-4xl text-primary">bookmark_border</span>
              <h3 className="text-label-lg font-bold text-on-surface">No courses found</h3>
              <p className="text-body-sm text-on-surface-variant max-w-[280px]">
                You have no in-progress courses tagged with "{selectedFilter}".
              </p>
              <button
                type="button"
                onClick={() => setSelectedFilter('All')}
                className="mt-2 px-4 py-1.5 rounded-full bg-primary text-on-primary text-label-md font-semibold cursor-pointer active:scale-95 transition-transform"
              >
                Show all my courses
              </button>
            </div>
          ) : (
            filteredCourses.map((course) => {
              const progress = course.progress ?? 0
              const courseImage =
                course.image ||
                'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=600&q=80'
              return (
                <article
                  key={course.id}
                  className="bg-surface-container-lowest border border-outline-variant/40 rounded-lg overflow-hidden shadow-[0_4px_14px_-2px_rgba(110,80,60,0.08)] transition-all hover:shadow-[0_8px_24px_-4px_rgba(190,129,110,0.22)]"
                >
                  <div className="grid grid-cols-2 h-56 sm:h-60">
                    {/* Left Image Square */}
                    <div className="relative h-full w-full overflow-hidden p-space-xs">
                      <img
                        className="w-full h-full object-cover rounded-DEFAULT"
                        alt={course.alt || course.title}
                        src={courseImage}
                      />
                      <span className="absolute top-3 left-3 bg-secondary-container/90 backdrop-blur-sm text-secondary px-space-xs py-0.5 rounded-full text-label-sm font-label-sm shadow-sm font-semibold">
                        {course.module || course.level}
                      </span>
                    </div>

                    {/* Right Content */}
                    <div className="p-space-sm flex flex-col justify-between h-full bg-surface-container-low/50">
                      <div className="flex flex-col gap-space-xs">
                        <div>
                          <span className="text-label-sm font-label-sm text-secondary uppercase tracking-wider font-semibold">
                            {course.category}
                          </span>
                          <h2 className="text-headline-sm font-headline-sm text-on-surface line-clamp-2 leading-snug">
                            {course.title}
                          </h2>
                        </div>

                        {/* Progress bar */}
                        <div className="flex flex-col gap-1">
                          <div className="flex justify-between items-center text-label-sm font-label-sm">
                            <span className="text-on-surface-variant font-label-sm">
                              {progress}% Completed
                            </span>
                            <span className="text-primary font-bold font-label-sm">
                              {progress}%
                            </span>
                          </div>
                          <div className="w-full h-2 bg-surface-variant rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary rounded-full transition-all duration-500"
                              style={{ width: `${progress}%` }}
                            ></div>
                          </div>
                        </div>

                        <div className="flex items-center gap-space-2xs text-on-surface-variant text-body-sm font-body-sm">
                          <span className="material-symbols-outlined text-base" data-icon="schedule">
                            schedule
                          </span>
                          <span>{course.duration}</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleContinue(course.id)}
                        className="w-full mt-space-xs bg-primary text-on-primary py-space-xs px-space-sm rounded-full font-label-md text-label-md flex items-center justify-center gap-space-2xs shadow-[0_4px_12px_rgba(131,78,62,0.25)] hover:bg-primary-container active:scale-95 transition-all cursor-pointer"
                      >
                        <span>Continue</span>
                        <span
                          className="material-symbols-outlined text-sm font-bold"
                          data-icon="arrow_forward"
                        >
                          arrow_forward
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              )
            })
          )}
        </section>

        {/* Creative Checkpoint Section */}
        <section className="bg-surface-container p-space-md rounded-lg flex flex-col items-center text-center gap-space-xs border border-outline-variant/30">
          <span className="material-symbols-outlined text-secondary text-headline-md" data-icon="tips_and_updates">
            tips_and_updates
          </span>
          <h3 className="text-headline-sm font-headline-sm text-on-surface">Creative Checkpoint</h3>
          <p className="text-body-sm font-body-sm text-on-surface-variant max-w-xs">
            Each session automatically bookmarks your exact spot so you can jump back whenever inspiration strikes!
          </p>
        </section>

      </main>

      {/* 3. Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 w-full z-50 flex justify-around items-center px-space-md py-space-xs max-w-[430px] mx-auto bg-surface shadow-lg">
        {/* Home */}
        <button
          type="button"
          onClick={() => handleTabClick('home')}
          className={`flex flex-col items-center justify-center px-space-md py-space-xs transition-colors duration-150 active:scale-95 cursor-pointer ${
            activeTab === 'home'
              ? 'bg-primary text-on-primary rounded-full'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined" data-icon="home">
            home
          </span>
          <span className="text-label-sm font-label-sm">Home</span>
        </button>

        {/* Courses */}
        <button
          type="button"
          onClick={() => handleTabClick('courses')}
          className={`flex flex-col items-center justify-center px-space-md py-space-xs transition-colors duration-150 active:scale-95 cursor-pointer ${
            activeTab === 'courses'
              ? 'bg-primary text-on-primary rounded-full'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined" data-icon="grid_view">
            grid_view
          </span>
          <span className="text-label-sm font-label-sm">Courses</span>
        </button>

        {/* My Courses (ACTIVE on this screen) */}
        <button
          type="button"
          onClick={() => handleTabClick('my-courses')}
          className={`flex flex-col items-center justify-center px-space-md py-space-xs transition-all duration-200 active:scale-95 cursor-pointer ${
            activeTab === 'my-courses'
              ? 'bg-primary text-on-primary rounded-full shadow-[0_4px_12px_rgba(131,78,62,0.3)]'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span
            className="material-symbols-outlined"
            data-icon="auto_stories"
            data-weight="fill"
            style={{ fontVariationSettings: activeTab === 'my-courses' ? "'FILL' 1" : "'FILL' 0" }}
          >
            auto_stories
          </span>
          <span className="text-label-sm font-label-sm">My Courses</span>
        </button>
      </nav>

    </div>
  )
}
