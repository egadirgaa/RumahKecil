import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Briefcase, GraduationCap } from 'lucide-react';

export function Experience() {
  const experiences = [
    {
      type: 'work',
      title: 'Senior Full Stack Developer',
      company: 'Tech Company Inc.',
      period: '2023 - Sekarang',
      description: 'Memimpin tim development dalam membangun aplikasi web skala enterprise. Mengimplementasikan best practices dan meningkatkan performa aplikasi hingga 40%.',
      achievements: [
        'Membangun microservices architecture yang scalable',
        'Mentoring junior developers',
        'Implementasi CI/CD pipeline',
      ],
    },
    {
      type: 'work',
      title: 'Full Stack Developer',
      company: 'Digital Agency',
      period: '2021 - 2023',
      description: 'Mengembangkan berbagai aplikasi web untuk klien dari berbagai industri. Fokus pada React, Node.js, dan cloud deployment.',
      achievements: [
        'Menyelesaikan 30+ proyek dengan tingkat kepuasan klien 95%',
        'Optimasi performa website hingga 60% lebih cepat',
        'Implementasi responsive design untuk semua device',
      ],
    },
    {
      type: 'education',
      title: 'Bachelor of Computer Science',
      company: 'Universitas Indonesia',
      period: '2017 - 2021',
      description: 'Lulus dengan predikat Cum Laude. Fokus pada Software Engineering dan Web Development.',
      achievements: [
        'IPK: 3.8/4.0',
        'Best Final Project Award',
        'Aktif di organisasi mahasiswa IT',
      ],
    },
    {
      type: 'work',
      title: 'Frontend Developer Intern',
      company: 'Startup Tech',
      period: '2020 - 2021',
      description: 'Magang sebagai Frontend Developer, mengembangkan user interface untuk aplikasi mobile dan web.',
      achievements: [
        'Mengembangkan 5+ landing pages dengan conversion rate tinggi',
        'Kolaborasi dengan designer untuk implementasi UI/UX',
        'Belajar teknologi modern seperti React dan TypeScript',
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-muted/30 pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary/10 rounded-full border border-primary/20 text-primary mb-4">
            Perjalanan Karir
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-6">
            Pengalaman & Pendidikan
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Timeline perjalanan profesional dan pendidikan saya
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-col md:gap-8`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-8 md:left-1/2 md:transform md:-translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center border-4 border-background z-10 shadow-lg">
                    {exp.type === 'work' ? (
                      <Briefcase className="h-6 w-6 text-primary-foreground" />
                    ) : (
                      <GraduationCap className="h-6 w-6 text-primary-foreground" />
                    )}
                  </div>

                  {/* Content */}
                  <div className={`w-full md:w-[calc(50%-4rem)] ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} ml-24 md:ml-0`}>
                    <motion.div whileHover={{ scale: 1.02 }}>
                      <Card className="p-6 bg-card hover:shadow-xl transition-all duration-300 border-border hover:border-primary/50">
                        <div className="inline-block px-3 py-1 bg-primary/10 rounded-full text-sm text-primary mb-3">
                          {exp.period}
                        </div>
                        <h3 className="text-xl mb-1">{exp.title}</h3>
                        <div className="text-accent mb-3">{exp.company}</div>
                        <p className="text-muted-foreground mb-4">{exp.description}</p>
                        <ul className={`space-y-2 text-sm text-muted-foreground ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="flex items-start gap-2 md:flex-row-reverse md:justify-end">
                              <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                              <span className="flex-1">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </Card>
                    </motion.div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block w-[calc(50%-4rem)]" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
