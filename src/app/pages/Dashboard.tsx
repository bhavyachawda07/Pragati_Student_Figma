import React from 'react';
import { Zap, CheckCircle, Video, Star, Calendar, User, ArrowRight, Play } from 'lucide-react';
import {
  Button,
  StatusBadge,
  AvatarChip,
  ProgressBar,
  ScoreRing,
  CountdownChip,
  EmptyState,
} from '../components/ui';

// Mock data
const stats = {
  xpEarned: 1250,
  assignmentsDone: 12,
  sessionsAttended: 8,
  overallScore: 85,
  completionRate: 72,
};

const upcomingSessions = [
  {
    id: 1,
    title: 'Advanced React Patterns',
    mentor: { name: 'Dr. Sarah Johnson', avatar: '' },
    date: new Date(Date.now() + 2 * 60 * 60 * 1000),
    duration: '2h',
    status: 'scheduled' as const,
    isLive: false,
  },
  {
    id: 2,
    title: 'System Design Fundamentals',
    mentor: { name: 'Prof. Raj Kumar', avatar: '' },
    date: new Date(Date.now() + 24 * 60 * 60 * 1000),
    duration: '1.5h',
    status: 'scheduled' as const,
    isLive: false,
  },
];

const moduleProgress = [
  { name: 'React Fundamentals', progress: 85, score: 88 },
  { name: 'JavaScript Advanced', progress: 92, score: 95 },
  { name: 'Node.js Backend', progress: 45, score: 72 },
  { name: 'Database Design', progress: 30, score: 65 },
];

const pendingTasks = [
  {
    id: 1,
    type: 'Assignment',
    title: 'Build a REST API with Express',
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    status: 'pending' as const,
  },
  {
    id: 2,
    type: 'Quiz',
    title: 'React Hooks Assessment',
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    status: 'pending' as const,
  },
  {
    id: 3,
    type: 'Project',
    title: 'E-commerce Frontend',
    dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    status: 'pending' as const,
  },
];

export function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <section className="bg-gradient-to-r from-[var(--teal-light)] to-white rounded-[var(--radius-lg)] p-4 md:p-6 lg:p-8 shadow-[var(--shadow-card)] relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="mb-2 text-2xl md:text-3xl lg:text-4xl">Good morning, Alex! 👋</h1>
          <div className="inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-[var(--radius-pill)] shadow-sm">
            <div className="w-6 h-6 bg-[var(--navy)] rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">T</span>
            </div>
            <span className="text-sm font-medium text-[var(--text-dark)]">TechCorp Recruitment Drive 2026</span>
          </div>
        </div>
        <div className="hidden md:block absolute right-8 bottom-0 text-6xl lg:text-8xl opacity-20">🦉</div>
      </section>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-white rounded-[var(--radius-md)] p-4 shadow-[var(--shadow-card)] border-l-3 border-[var(--orange)]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Zap className="w-5 h-5 text-[var(--orange)]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--orange)]">{stats.xpEarned}</p>
              <p className="text-xs text-[var(--text-mid)]">XP Earned</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[var(--radius-md)] p-4 shadow-[var(--shadow-card)] border-l-3 border-[var(--teal)]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[var(--teal-light)] rounded-lg">
              <CheckCircle className="w-5 h-5 text-[var(--teal)]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--teal)]">{stats.assignmentsDone}</p>
              <p className="text-xs text-[var(--text-mid)]">Assignments Done</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[var(--radius-md)] p-4 shadow-[var(--shadow-card)] border-l-3 border-[var(--purple)]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Video className="w-5 h-5 text-[var(--purple)]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--purple)]">{stats.sessionsAttended}</p>
              <p className="text-xs text-[var(--text-mid)]">Sessions Attended</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[var(--radius-md)] p-4 shadow-[var(--shadow-card)] border-l-3 border-[var(--green)]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Star className="w-5 h-5 text-[var(--green)]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[var(--green)]">{stats.overallScore}%</p>
              <p className="text-xs text-[var(--text-mid)]">Overall Score</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid md:grid-cols-2 gap-5 md:gap-6">
        {/* Upcoming Sessions */}
        <section className="bg-white rounded-[var(--radius-lg)] p-4 md:p-6 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[var(--teal)]" />
              <h2>Upcoming Sessions</h2>
            </div>
            <Button variant="ghost" size="sm">
              View All <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          <div className="space-y-4">
            {upcomingSessions.map((session) => (
              <div
                key={session.id}
                className="p-4 border border-[var(--gray-200)] rounded-[var(--radius-md)] hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-[var(--text-dark)]">{session.title}</h3>
                  <StatusBadge status={session.status} />
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <AvatarChip name={session.mentor.name} src={session.mentor.avatar} size="sm" />
                  <span className="text-sm text-[var(--text-mid)]">{session.mentor.name}</span>
                </div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <CountdownChip targetDate={session.date} />
                  <Button variant="secondary" size="sm" className="w-full sm:w-auto" disabled>
                    Join Session
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pending Tasks */}
        <section className="bg-white rounded-[var(--radius-lg)] p-4 md:p-6 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between mb-4">
            <h2>Pending Tasks</h2>
            <Button variant="ghost" size="sm">
              View All <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          <div className="space-y-3">
            {pendingTasks.slice(0, 3).map((task) => (
              <div
                key={task.id}
                className="p-4 border border-[var(--gray-200)] rounded-[var(--radius-md)] hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <StatusBadge
                        status={
                          task.type === 'Assignment'
                            ? 'pending'
                            : task.type === 'Quiz'
                              ? 'scheduled'
                              : 'pending'
                        }
                      />
                      <span className="text-xs font-medium text-[var(--text-mid)]">{task.type}</span>
                    </div>
                    <h4 className="font-medium text-sm">{task.title}</h4>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <CountdownChip targetDate={task.dueDate} />
                  <Button variant="primary" size="sm" className="w-full sm:w-auto">
                    Start
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Training Progress */}
      <section className="bg-white rounded-[var(--radius-lg)] p-4 md:p-6 shadow-[var(--shadow-card)]">
        <div className="flex items-center justify-between mb-6">
          <h2>Training Progress</h2>
          <Button variant="ghost" size="sm">
            View Full Report <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            {moduleProgress.map((module, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[var(--text-dark)]">{module.name}</span>
                  <span className="px-2 py-0.5 bg-[var(--orange)] text-white text-xs font-bold rounded-[var(--radius-pill)]">
                    {module.score}
                  </span>
                </div>
                <ProgressBar
                  value={module.progress}
                  color={module.progress >= 75 ? 'green' : module.progress >= 50 ? 'teal' : 'amber'}
                />
              </div>
            ))}
          </div>

          <div className="hidden md:flex justify-center items-center">
            <ScoreRing score={stats.completionRate} size="lg" label="Overall Completion" />
          </div>
        </div>
      </section>
    </div>
  );
}
