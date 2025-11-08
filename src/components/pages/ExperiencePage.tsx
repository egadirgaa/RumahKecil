import { motion } from 'motion/react';
import { Card } from '../ui/card';
import { Briefcase, GraduationCap } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

export function ExperiencePage() {
  const workExperience = [
    {
      title: 'Senior Full Stack Developer',
      company: 'Tech Company Inc.',
      period: '2023 - Sekarang',
      location: 'Jakarta, Indonesia',
      description: 'Memimpin tim development dalam membangun aplikasi web skala enterprise dengan fokus pada performance optimization dan scalability.',
      achievements: [
        'Membangun microservices architecture yang dapat menangani 1M+ requests per hari',
        'Meningkatkan performa aplikasi hingga 40% melalui code optimization',
        'Mentoring 5 junior developers dan meningkatkan produktivitas tim 30%',
        'Implementasi CI/CD pipeline yang mengurangi deployment time 60%',
      ],
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'AWS'],
    },
    {
      title: 'Full Stack Developer',
      company: 'Digital Agency',
      period: '2021 - 2023',
      location: 'Jakarta, Indonesia',
      description: 'Mengembangkan berbagai aplikasi web untuk klien dari berbagai industri dengan fokus pada React ecosystem dan modern web technologies.',
      achievements: [
        'Menyelesaikan 30+ proyek web dengan tingkat kepuasan klien 95%',
        'Optimasi performa website hingga 60% lebih cepat dengan lazy loading dan code splitting',
        'Implementasi responsive design untuk semua device dengan mobile-first approach',
        'Kolaborasi dengan designer untuk menciptakan user experience yang optimal',
      ],
      technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    },
    {
      title: 'Frontend Developer Intern',
      company: 'Startup Tech',
      period: '2020 - 2021',
      location: 'Jakarta, Indonesia',
      description: 'Magang sebagai Frontend Developer, mengembangkan user interface untuk aplikasi mobile dan web dengan fokus pada UI/UX.',
      achievements: [
        'Mengembangkan 5+ landing pages dengan conversion rate tinggi',
        'Kolaborasi dengan designer untuk implementasi UI/UX yang pixel-perfect',
        'Belajar teknologi modern seperti React, TypeScript, dan state management',
        'Berkontribusi dalam development fitur-fitur baru aplikasi',
      ],
      technologies: ['React', 'JavaScript', 'CSS', 'Git'],
    },
  ];

  const education = [
    {
      degree: 'Bachelor of Computer Science',
      institution: 'Universitas Indonesia',
      period: '2017 - 2021',
      location: 'Jakarta, Indonesia',
      description: 'Lulus dengan predikat Cum Laude dengan fokus pada Software Engineering dan Web Development.',
      achievements: [
        'IPK: 3.8/4.0',
        'Best Final Project Award - Web Application Development',
        'Aktif di Himpunan Mahasiswa Informatika',
        'Teaching Assistant untuk mata kuliah Web Programming',
      ],
      coursework: ['Data Structures', 'Algorithms', 'Web Development', 'Database Systems', 'Software Engineering'],
    },
  ];

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl mb-4">Pengalaman & Pendidikan</h1>
        <p className="text-muted-foreground text-lg">
          Timeline perjalanan profesional dan pendidikan saya
        </p>
      </motion.div>

      <Tabs defaultValue="work" className="mb-8">
        <TabsList className="mb-6">
          <TabsTrigger value="work" className="gap-2">
            <Briefcase className="h-4 w-4" />
            Pengalaman Kerja
          </TabsTrigger>
          <TabsTrigger value="education" className="gap-2">
            <GraduationCap className="h-4 w-4" />
            Pendidikan
          </TabsTrigger>
        </TabsList>

        <TabsContent value="work">
          <div className="space-y-6">
            {workExperience.map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 bg-card hover:shadow-lg transition-all relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-accent" />
                  
                  <div className="ml-4">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-2xl mb-1">{job.title}</h3>
                        <div className="flex flex-wrap items-center gap-2 text-muted-foreground">
                          <span className="text-primary">{job.company}</span>
                          <span>•</span>
                          <span>{job.location}</span>
                        </div>
                      </div>
                      <div className="px-3 py-1 bg-primary/10 rounded-full text-sm text-primary border border-primary/20">
                        {job.period}
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4">{job.description}</p>

                    <div className="mb-4">
                      <h4 className="mb-2">Pencapaian:</h4>
                      <ul className="space-y-2">
                        {job.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="mb-2 text-sm">Teknologi:</h4>
                      <div className="flex flex-wrap gap-2">
                        {job.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-primary/10 rounded-lg text-sm text-primary border border-primary/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="education">
          <div className="space-y-6">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 bg-card hover:shadow-lg transition-all relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-accent" />
                  
                  <div className="ml-4">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-2xl mb-1">{edu.degree}</h3>
                        <div className="flex flex-wrap items-center gap-2 text-muted-foreground">
                          <span className="text-primary">{edu.institution}</span>
                          <span>•</span>
                          <span>{edu.location}</span>
                        </div>
                      </div>
                      <div className="px-3 py-1 bg-primary/10 rounded-full text-sm text-primary border border-primary/20">
                        {edu.period}
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4">{edu.description}</p>

                    <div className="mb-4">
                      <h4 className="mb-2">Pencapaian:</h4>
                      <ul className="space-y-2">
                        {edu.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="mb-2 text-sm">Mata Kuliah Relevan:</h4>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course) => (
                          <span
                            key={course}
                            className="px-3 py-1 bg-primary/10 rounded-lg text-sm text-primary border border-primary/20"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
