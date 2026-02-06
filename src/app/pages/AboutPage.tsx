import { Card, CardContent } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Target, Eye, Users, Award, TrendingUp, Globe, Heart, Lightbulb } from 'lucide-react';

export function AboutPage() {
  const values = [
    {
      icon: <Lightbulb className="h-8 w-8 text-primary" />,
      title: 'Innovation',
      description: 'We constantly evolve our teaching methods and content to stay ahead.',
    },
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: 'Student Success',
      description: 'Your growth and achievement are at the heart of everything we do.',
    },
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: 'Accessibility',
      description: 'Quality education should be accessible to everyone, everywhere.',
    },
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: 'Excellence',
      description: 'We maintain the highest standards in course quality and instruction.',
    },
  ];

  const team = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Chief Academic Officer',
      expertise: 'Computer Science & Education',
    },
    {
      name: 'Michael Chen',
      role: 'Head of Content',
      expertise: 'Data Science & AI',
    },
    {
      name: 'Emily Davis',
      role: 'Director of Marketing',
      expertise: 'Digital Strategy',
    },
    {
      name: 'Alex Martinez',
      role: 'Lead Design Instructor',
      expertise: 'UI/UX Design',
    },
  ];

  const stats = [
    { value: '50,000+', label: 'Active Students' },
    { value: '200+', label: 'Expert Instructors' },
    { value: '500+', label: 'Courses Available' },
    { value: '100+', label: 'Countries Reached' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl mb-6" style={{ fontWeight: 700 }}>
              About <span className="text-primary">EduSmart Academy</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Empowering learners worldwide to achieve their goals through accessible, high-quality
              education and expert instruction.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card>
              <CardContent className="p-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl mb-4" style={{ fontWeight: 700 }}>
                  Our Mission
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  To democratize education by providing world-class learning experiences that are
                  accessible, affordable, and effective. We believe everyone deserves the
                  opportunity to learn new skills and transform their lives through quality
                  education.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                  <Eye className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl mb-4" style={{ fontWeight: 700 }}>
                  Our Vision
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  To become the world's most trusted online learning platform, where millions of
                  learners discover their potential, develop in-demand skills, and achieve their
                  career goals with confidence and competence.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-primary text-primary-foreground">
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

      {/* Our Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl mb-6" style={{ fontWeight: 700 }}>
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2018, EduSmart Academy started with a simple idea: make quality
                  education accessible to everyone. What began as a small platform with just 10
                  courses has grown into a global learning community serving over 50,000 students
                  across 100+ countries.
                </p>
                <p>
                  Our team of educators, industry experts, and technologists work tirelessly to
                  create engaging, practical courses that deliver real results. We partner with
                  leading professionals to ensure our content stays current with industry trends
                  and best practices.
                </p>
                <p>
                  Today, we're proud to offer over 500 courses spanning technology, business,
                  design, and more. But our mission remains the same: help learners achieve their
                  goals and transform their careers through exceptional online education.
                </p>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1496180470114-6ef490f3ff22?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzcwMzYyMDE4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Team collaboration"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4" style={{ fontWeight: 700 }}>
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-8 pb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary mb-4">
                    {value.icon}
                  </div>
                  <h3 className="mb-3" style={{ fontWeight: 600 }}>
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4" style={{ fontWeight: 700 }}>
              Meet Our Team
            </h2>
            <p className="text-lg text-muted-foreground">
              Passionate educators and industry experts dedicated to your success
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-8 pb-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 mx-auto mb-4" />
                  <h3 className="mb-1" style={{ fontWeight: 600 }}>
                    {member.name}
                  </h3>
                  <p className="text-sm text-primary mb-2">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.expertise}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-4" style={{ fontWeight: 700 }}>
            Join Our Learning Community
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Start your learning journey today and become part of our global student community
          </p>
        </div>
      </section>
    </div>
  );
}
