import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ExternalLink, Github } from 'lucide-react';
import { Badge } from './ui/badge';

interface ProjectsProps {
  projectImages: string[];
}

export function Projects({ projectImages }: ProjectsProps) {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Platform e-commerce modern dengan fitur lengkap termasuk payment gateway, admin dashboard, dan real-time notifications.',
      image: projectImages[0],
      tags: ['React', 'Next.js', 'TypeScript', 'Stripe', 'PostgreSQL'],
      link: '#',
      github: '#',
    },
    {
      title: 'Task Management App',
      description: 'Aplikasi manajemen tugas yang intuitif dengan drag & drop interface, kolaborasi tim, dan integrasi kalender.',
      image: projectImages[1],
      tags: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Tailwind'],
      link: '#',
      github: '#',
    },
    {
      title: 'Social Media Dashboard',
      description: 'Dashboard analytics untuk social media dengan visualisasi data interaktif dan automated reporting.',
      image: projectImages[2],
      tags: ['Vue.js', 'Express', 'Chart.js', 'Redis', 'AWS'],
      link: '#',
      github: '#',
    },
    {
      title: 'Real Estate Portal',
      description: 'Portal properti dengan pencarian advanced, virtual tour, dan sistem booking appointment terintegrasi.',
      image: projectImages[0],
      tags: ['Next.js', 'Prisma', 'PostgreSQL', 'Mapbox', 'Vercel'],
      link: '#',
      github: '#',
    },
    {
      title: 'Learning Management System',
      description: 'Platform pembelajaran online dengan video streaming, quiz interaktif, dan progress tracking.',
      image: projectImages[1],
      tags: ['React', 'Firebase', 'TypeScript', 'Cloudinary'],
      link: '#',
      github: '#',
    },
    {
      title: 'Healthcare Appointment',
      description: 'Sistem booking appointment untuk klinik dengan fitur telemedicine dan medical records.',
      image: projectImages[2],
      tags: ['Next.js', 'Supabase', 'WebRTC', 'Tailwind CSS'],
      link: '#',
      github: '#',
    },
  ];

  return (
    <section id="projects" className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary/10 rounded-full border border-primary/20 text-primary mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-6">
            Proyek Terbaru
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Berikut adalah beberapa proyek yang telah saya kerjakan
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <Card className="overflow-hidden h-full bg-card hover:shadow-2xl transition-all duration-300 border-border hover:border-primary/50 flex flex-col">
                <div className="relative aspect-video overflow-hidden bg-muted">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="bg-primary hover:bg-primary/90"
                        asChild
                      >
                        <a href={project.link} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        asChild
                      >
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl mb-2">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Button
            size="lg"
            variant="outline"
            className="border-primary/20 hover:bg-primary/10"
            asChild
          >
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-5 w-5" />
              Lihat Lebih Banyak di GitHub
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
