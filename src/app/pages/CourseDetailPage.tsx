import { useParams, Link } from 'react-router-dom';
import { courses } from '../data/courses';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import {
  Star,
  Clock,
  Users,
  Award,
  CheckCircle2,
  PlayCircle,
  BookOpen,
  ArrowLeft,
} from 'lucide-react';

export function CourseDetailPage() {
  const { id } = useParams();
  const course = courses.find((c) => c.id === id);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl mb-4" style={{ fontWeight: 700 }}>
            Course not found
          </h1>
          <Link to="/courses">
            <Button>Back to Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  const benefits = [
    'Lifetime access to course materials',
    'Certificate of completion',
    'Access to exclusive student community',
    'Direct instructor support',
    'Downloadable resources',
    'Mobile and desktop access',
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link to="/courses">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Courses
            </Button>
          </Link>
        </div>
      </div>

      {/* Course Header */}
      <div className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <Badge className="bg-white/20 text-white hover:bg-white/30">
                  {course.category}
                </Badge>
                <Badge className="bg-white/20 text-white hover:bg-white/30">
                  {course.level}
                </Badge>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl mb-4" style={{ fontWeight: 700 }}>
                {course.title}
              </h1>
              <p className="text-lg mb-6 opacity-90">{course.description}</p>
              <div className="flex flex-wrap items-center gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span style={{ fontWeight: 600 }}>{course.rating}</span>
                  <span className="opacity-75">({course.students.toLocaleString()} students)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  <span>{course.students.toLocaleString()} enrolled</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/20" />
                <div>
                  <div className="text-sm opacity-75">Instructor</div>
                  <div style={{ fontWeight: 600 }}>{course.instructor}</div>
                </div>
              </div>
            </div>

            {/* Course Card */}
            <div>
              <Card className="sticky top-20">
                <div className="relative h-48 overflow-hidden rounded-t-lg">
                  <ImageWithFallback
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                  <button className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-colors">
                    <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center">
                      <PlayCircle className="h-8 w-8 text-primary" />
                    </div>
                  </button>
                </div>
                <CardContent className="p-6">
                  <div className="mb-6">
                    <div className="text-3xl text-primary mb-2" style={{ fontWeight: 700 }}>
                      ${course.price}
                    </div>
                    <div className="text-sm text-muted-foreground">One-time payment</div>
                  </div>
                  <Button className="w-full mb-4" size="lg">
                    <BookOpen className="mr-2 h-5 w-5" />
                    Enroll Now
                  </Button>
                  <Button variant="outline" className="w-full" size="lg">
                    Add to Wishlist
                  </Button>
                  <div className="mt-6 pt-6 border-t space-y-3">
                    <div className="text-sm" style={{ fontWeight: 600 }}>
                      This course includes:
                    </div>
                    {benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* What You'll Learn */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl mb-6" style={{ fontWeight: 700 }}>
                  What You'll Learn
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    'Master core concepts and principles',
                    'Build real-world projects',
                    'Learn industry best practices',
                    'Develop problem-solving skills',
                    'Gain practical experience',
                    'Prepare for career advancement',
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Curriculum */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl mb-6" style={{ fontWeight: 700 }}>
                  Course Curriculum
                </h2>
                <Accordion type="single" collapsible className="w-full">
                  {course.curriculum.map((section, index) => (
                    <AccordionItem key={index} value={`section-${index}`}>
                      <AccordionTrigger>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm" style={{ fontWeight: 600 }}>
                            {index + 1}
                          </div>
                          <span>{section.title}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="pl-11 space-y-3">
                          {section.lessons.map((lesson, lessonIndex) => (
                            <div
                              key={lessonIndex}
                              className="flex items-center gap-3 py-2 text-muted-foreground"
                            >
                              <PlayCircle className="h-4 w-4" />
                              <span>{lesson}</span>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>

            {/* Instructor */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl mb-6" style={{ fontWeight: 700 }}>
                  About the Instructor
                </h2>
                <div className="flex items-start gap-4">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex-shrink-0" />
                  <div>
                    <h3 className="mb-1" style={{ fontWeight: 600 }}>
                      {course.instructor}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Expert instructor with 10+ years of experience in {course.category}
                    </p>
                    <div className="flex gap-6 text-sm">
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-yellow-400" />
                        <span>4.9 Rating</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        <span>50,000+ Students</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="h-4 w-4" />
                        <span>15 Courses</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Only on desktop */}
          <div className="hidden lg:block">
            <div className="sticky top-20 space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="mb-4" style={{ fontWeight: 600 }}>
                    Course Features
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Clock className="h-5 w-5 text-primary" />
                      <div>
                        <div className="text-sm" style={{ fontWeight: 600 }}>
                          Duration
                        </div>
                        <div className="text-sm text-muted-foreground">{course.duration}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Award className="h-5 w-5 text-primary" />
                      <div>
                        <div className="text-sm" style={{ fontWeight: 600 }}>
                          Level
                        </div>
                        <div className="text-sm text-muted-foreground">{course.level}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="h-5 w-5 text-primary" />
                      <div>
                        <div className="text-sm" style={{ fontWeight: 600 }}>
                          Students
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {course.students.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
