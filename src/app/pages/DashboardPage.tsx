import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import {
  BookOpen,
  Award,
  Clock,
  TrendingUp,
  Calendar,
  PlayCircle,
  CheckCircle2,
  Star,
  Settings,
  Bell,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export function DashboardPage() {
  const enrolledCourses = [
    {
      id: '1',
      title: 'Complete Web Development Bootcamp',
      progress: 65,
      image:
        'https://images.unsplash.com/photo-1556792189-55769c8dfbac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvZGUlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NzAzNzM0MDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      nextLesson: 'React Hooks Advanced',
      totalLessons: 120,
      completedLessons: 78,
      lastAccessed: '2 hours ago',
    },
    {
      id: '4',
      title: 'UI/UX Design Complete Course',
      progress: 30,
      image:
        'https://images.unsplash.com/photo-1510832758362-af875829efcf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBjcmVhdGl2ZSUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NzAzMTkyNTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      nextLesson: 'Design Systems',
      totalLessons: 80,
      completedLessons: 24,
      lastAccessed: '1 day ago',
    },
    {
      id: '3',
      title: 'Digital Marketing Masterclass',
      progress: 85,
      image:
        'https://images.unsplash.com/photo-1709281847780-2b34c28853c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJrZXRpbmclMjBkaWdpdGFsJTIwc3RyYXRlZ3l8ZW58MXx8fHwxNzcwMzI5NjY4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      nextLesson: 'ROI Tracking',
      totalLessons: 60,
      completedLessons: 51,
      lastAccessed: '3 days ago',
    },
  ];

  const achievements = [
    { title: 'First Course Completed', icon: Award, earned: true },
    { title: '7 Day Streak', icon: TrendingUp, earned: true },
    { title: 'Fast Learner', icon: Clock, earned: true },
    { title: '10 Courses Completed', icon: BookOpen, earned: false },
  ];

  const upcomingDeadlines = [
    { course: 'Web Development', task: 'Final Project Submission', dueDate: 'Feb 10, 2026' },
    { course: 'UI/UX Design', task: 'Portfolio Review', dueDate: 'Feb 15, 2026' },
  ];

  const stats = [
    { label: 'Courses Enrolled', value: '3', icon: BookOpen },
    { label: 'Hours Learned', value: '127', icon: Clock },
    { label: 'Certificates', value: '2', icon: Award },
    { label: 'Current Streak', value: '12 days', icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl mb-2" style={{ fontWeight: 700 }}>
              Welcome back, John!
            </h1>
            <p className="text-muted-foreground">Continue your learning journey</p>
          </div>
          <div className="flex gap-3 mt-4 md:mt-0">
            <Button variant="outline" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon">
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl mb-1" style={{ fontWeight: 700 }}>
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Continue Learning */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl mb-6" style={{ fontWeight: 700 }}>
                  Continue Learning
                </h2>
                <div className="space-y-4">
                  {enrolledCourses.map((course) => (
                    <div
                      key={course.id}
                      className="flex flex-col sm:flex-row gap-4 p-4 rounded-lg border hover:bg-accent transition-colors"
                    >
                      <div className="w-full sm:w-32 h-24 rounded-lg overflow-hidden flex-shrink-0">
                        <ImageWithFallback
                          src={course.image}
                          alt={course.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="mb-1" style={{ fontWeight: 600 }}>
                              {course.title}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              Last accessed {course.lastAccessed}
                            </p>
                          </div>
                          <Badge variant="outline">{course.progress}%</Badge>
                        </div>
                        <div className="mb-3">
                          <div className="flex items-center justify-between text-sm mb-2">
                            <span className="text-muted-foreground">
                              {course.completedLessons} of {course.totalLessons} lessons
                            </span>
                          </div>
                          <Progress value={course.progress} />
                        </div>
                        <div className="flex items-center gap-3">
                          <Link to={`/course/${course.id}`}>
                            <Button size="sm">
                              <PlayCircle className="mr-2 h-4 w-4" />
                              Continue: {course.nextLesson}
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Learning Activity */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl mb-6" style={{ fontWeight: 700 }}>
                  Learning Activity
                </h2>
                <Tabs defaultValue="week">
                  <TabsList className="mb-4">
                    <TabsTrigger value="week">This Week</TabsTrigger>
                    <TabsTrigger value="month">This Month</TabsTrigger>
                    <TabsTrigger value="year">This Year</TabsTrigger>
                  </TabsList>
                  <TabsContent value="week" className="space-y-4">
                    <div className="grid grid-cols-7 gap-2">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                        <div key={day} className="text-center">
                          <div className="text-xs text-muted-foreground mb-2">{day}</div>
                          <div
                            className={`h-20 rounded-lg ${
                              i < 5
                                ? 'bg-primary/20 border-2 border-primary'
                                : 'bg-muted border-2 border-border'
                            } flex items-center justify-center`}
                          >
                            {i < 5 && <CheckCircle2 className="h-5 w-5 text-primary" />}
                          </div>
                          <div className="text-xs mt-2" style={{ fontWeight: 600 }}>
                            {i < 5 ? `${Math.floor(Math.random() * 3) + 1}h` : '0h'}
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                  <TabsContent value="month">Monthly activity view</TabsContent>
                  <TabsContent value="year">Yearly activity view</TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Card */}
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 mx-auto mb-4" />
                <h3 className="mb-1" style={{ fontWeight: 600 }}>
                  John Doe
                </h3>
                <p className="text-sm text-muted-foreground mb-4">john.doe@example.com</p>
                <div className="flex items-center justify-center gap-1 mb-4">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm" style={{ fontWeight: 600 }}>
                    Premium Member
                  </span>
                </div>
                <Button variant="outline" className="w-full">
                  Edit Profile
                </Button>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardContent className="p-6">
                <h3 className="mb-4" style={{ fontWeight: 600 }}>
                  Achievements
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {achievements.map((achievement, index) => (
                    <div
                      key={index}
                      className={`p-3 rounded-lg text-center ${
                        achievement.earned
                          ? 'bg-primary/10 border-2 border-primary'
                          : 'bg-muted opacity-50'
                      }`}
                    >
                      <achievement.icon
                        className={`h-8 w-8 mx-auto mb-2 ${
                          achievement.earned ? 'text-primary' : 'text-muted-foreground'
                        }`}
                      />
                      <p className="text-xs" style={{ fontWeight: 600 }}>
                        {achievement.title}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Deadlines */}
            <Card>
              <CardContent className="p-6">
                <h3 className="mb-4" style={{ fontWeight: 600 }}>
                  Upcoming Deadlines
                </h3>
                <div className="space-y-4">
                  {upcomingDeadlines.map((deadline, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Calendar className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm mb-1" style={{ fontWeight: 600 }}>
                          {deadline.task}
                        </div>
                        <div className="text-xs text-muted-foreground mb-1">
                          {deadline.course}
                        </div>
                        <div className="text-xs text-destructive">Due: {deadline.dueDate}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-gradient-to-br from-blue-50 to-white">
              <CardContent className="p-6">
                <h3 className="mb-4" style={{ fontWeight: 600 }}>
                  Quick Actions
                </h3>
                <div className="space-y-2">
                  <Link to="/courses">
                    <Button variant="outline" className="w-full justify-start">
                      <BookOpen className="mr-2 h-4 w-4" />
                      Browse Courses
                    </Button>
                  </Link>
                  <Button variant="outline" className="w-full justify-start">
                    <Award className="mr-2 h-4 w-4" />
                    View Certificates
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
