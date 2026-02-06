import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { CourseCard } from '../components/CourseCard';
import { courses } from '../data/courses';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import {
  GraduationCap,
  Users,
  Award,
  BookOpen,
  CheckCircle2,
  Star,
  TrendingUp,
  Globe,
} from 'lucide-react';

export function HomePage() {
  const featuredCourses = courses.slice(0, 3);

  const features = [
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: 'Expert Instructors',
      description: 'Learn from industry professionals with years of experience',
    },
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: 'Certified Courses',
      description: 'Get recognized certificates upon course completion',
    },
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: 'Learn Anywhere',
      description: 'Access courses from anywhere, anytime on any device',
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-primary" />,
      title: 'Career Growth',
      description: 'Advance your career with in-demand skills',
    },
  ];

  const testimonials = [
    {
      name: 'John Smith',
      role: 'Software Developer',
      content:
        'EduSmart Academy transformed my career. The courses are well-structured and the instructors are amazing!',
      rating: 5,
    },
    {
      name: 'Maria Garcia',
      role: 'Digital Marketer',
      content:
        'Best investment I made in myself. The practical projects helped me land my dream job.',
      rating: 5,
    },
    {
      name: 'David Kim',
      role: 'UX Designer',
      content:
        'The design courses are top-notch. I gained skills that immediately improved my work quality.',
      rating: 5,
    },
  ];

  const stats = [
    { value: '50,000+', label: 'Students Enrolled' },
    { value: '200+', label: 'Expert Instructors' },
    { value: '500+', label: 'Online Courses' },
    { value: '95%', label: 'Success Rate' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6" style={{ fontWeight: 700 }}>
                Transform Your Future with{' '}
                <span className="text-primary">Quality Education</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Join thousands of students learning new skills, advancing their careers, and
                achieving their goals with expert-led online courses.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/courses">
                  <Button size="lg" className="w-full sm:w-auto">
                    <GraduationCap className="mr-2 h-5 w-5" />
                    Explore Courses
                  </Button>
                </Link>
                <Link to="/login?mode=signup">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    Start Learning Free
                  </Button>
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-8">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white"
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">50,000+ students</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span style={{ fontWeight: 600 }}>4.8/5</span>
                  <span className="text-sm text-muted-foreground">(12k reviews)</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758612214917-81d7956c09de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBlZHVjYXRpb24lMjBzdHVkZW50JTIwbGFwdG9wfGVufDF8fHx8MTc3MDM5NzE4MXww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Student learning"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl mb-2" style={{ fontWeight: 700 }}>
                  {stat.value}
                </div>
                <div className="text-sm md:text-base opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4" style={{ fontWeight: 700 }}>
              Featured Courses
            </h2>
            <p className="text-lg text-muted-foreground">
              Explore our most popular courses and start learning today
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} {...course} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/courses">
              <Button size="lg">
                View All Courses
                <BookOpen className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4" style={{ fontWeight: 700 }}>
              Why Choose EduSmart Academy?
            </h2>
            <p className="text-lg text-muted-foreground">
              Join a community of learners and achieve your goals
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-8 pb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="mb-3" style={{ fontWeight: 600 }}>
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4" style={{ fontWeight: 700 }}>
              What Our Students Say
            </h2>
            <p className="text-lg text-muted-foreground">
              Success stories from our learning community
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">"{testimonial.content}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600" />
                    <div>
                      <div style={{ fontWeight: 600 }}>{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-4" style={{ fontWeight: 700 }}>
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Join thousands of students and transform your career with our expert-led courses
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login?mode=signup">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100 w-full sm:w-auto">
                <CheckCircle2 className="mr-2 h-5 w-5" />
                Get Started Now
              </Button>
            </Link>
            <Link to="/courses">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10 w-full sm:w-auto"
              >
                Browse Courses
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
