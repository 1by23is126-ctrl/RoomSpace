'use client'

import React from 'react'
import WelcomeHero from './WelcomeHero'
import DashboardCards from './DashboardCards'
import ProjectTracker from './ProjectTracker'
import BudgetOverview from './BudgetOverview'
import UpcomingMeetings from './UpcomingMeetings'
import RecentActivity from './RecentActivity'
import QuickActions from './QuickActions'
import AIAssistant from './AIAssistant'

export default function DashboardShell() {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-8">
      {/* Welcome Section */}
      <WelcomeHero />

      {/* KPI Cards */}
      <div>
        <DashboardCards />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Projects & Budget */}
        <div className="lg:col-span-2 space-y-8">
          <ProjectTracker />
          <BudgetOverview />
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-8">
          <UpcomingMeetings />
          <QuickActions />
        </div>
      </div>

      {/* Full Width Sections */}
      <div className="grid grid-cols-1 gap-8">
        <RecentActivity />
      </div>

      {/* AI Assistant - Floating */}
      <AIAssistant />
    </div>
  )
}
