import { motion } from 'motion/react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { ExternalLink, Github, Star } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

export function ProjectsPage() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Platform e-commerce modern dengan fitur lengkap termasuk payment gateway, admin dashboard, real-time notifications, dan inventory management.',
      image: 'https://images.unsplash.com/photo-1676792519027-7c42006d7b4a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NjI1MDA4MDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['React', 'Next.js', 'TypeScript', 'Stripe', 'PostgreSQL'],
      category: 'Web App',
      featured: true,
      link: '#',
      github: '#',
    },
    {
      title: 'Task Management App',
      description: 'Aplikasi manajemen tugas yang intuitif dengan drag & drop interface, kolaborasi tim real-time, dan integrasi kalender.',
      image: 'https://images.unsplash.com/photo-1505304451-3b3b85a91afe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGNvZGluZ3xlbnwxfHx8fDE3NjI0Nzc0ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Tailwind'],
      category: 'Web App',
      featured: true,
      link: '#',
      github: '#',
    },
    {
      title: 'Social Media Dashboard',
      description: 'Dashboard analytics untuk social media dengan visualisasi data interaktif dan automated reporting.',
      image: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ258ZW58MXx8fHwxNzYyNDc5Njg0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Vue.js', 'Express', 'Chart.js', 'Redis', 'AWS'],
      category: 'Dashboard',
      featured: false,
      link: '#',
      github: '#',
    },
    {
      title: 'Portfolio Website Builder',
      description: 'Platform untuk membuat portfolio website dengan drag & drop editor dan template library.',
      image: 'https://images.unsplash.com/photo-1676792519027-7c42006d7b4a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NjI1MDA4MDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
      category: 'Tool',
      featured: false,
      link: '#',
      github: '#',
    },
    {
      title: 'Learning Management System',
      description: 'Platform pembelajaran online dengan video streaming, quiz interaktif, dan progress tracking.',
      image: 'https://images.unsplash.com/photo-1505304451-3b3b85a91afe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGNvZGluZ3xlbnwxfHx8fDE3NjI0Nzc0ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Next.js', 'Firebase', 'TypeScript', 'Cloudinary'],
      category: 'Web App',
      featured: false,
      link: '#',
      github: '#',
    },
    {
      title: 'API Gateway Service',
      description: 'Microservice API gateway dengan rate limiting, authentication, dan monitoring.',
      image: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ258ZW58MXx8fHwxNzYyNDc5Njg0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Node.js', 'Express', 'Redis', 'Docker', 'Nginx'],
      category: 'API',
      featured: false,
      link: '#',
      github: '#',
    },
  ];

  const categories = ['Semua', 'Web App', 'Dashboard', 'Tool', 'API'];

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl mb-4">Portfolio Proyek</h1>
        <p className="text-muted-foreground text-lg">
          Berikut adalah beberapa proyek yang telah saya kerjakan
        </p>
      </motion.div>

      <Tabs defaultValue="Semua" className="mb-8">
        <TabsList className="mb-6">
          {categories.map((cat) => (
            <TabsTrigger key={cat} value={cat}>
              {cat}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((category) => (
          <TabsContent key={category} value={category}>
            {/* Featured Projects */}
            {category === 'Semua' && (
              <div className="mb-8">
                <h2 className="text-2xl mb-4 flex items-center gap-2">
                  <Star className="h-6 w-6 text-primary fill-primary" />
                  Proyek Unggulan
                </h2>
                <div className="grid lg:grid-cols-2 gap-6">
                  {projects
                    .filter((p) => p.featured)
                    .map((project, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="overflow-hidden h-full flex flex-col bg-card hover:shadow-xl transition-all border-primary/20">
                          <div className="aspect-video overflow-hidden bg-muted relative">
                            <img
                              src={project.image}
                              alt={project.title}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute top-3 right-3">
                              <Badge className="bg-primary text-primary-foreground">
                                Featured
                              </Badge>
                            </div>
                          </div>
                          <div className="p-6 flex-1 flex flex-col">
                            <h3 className="text-xl mb-2">{project.title}</h3>
                            <p className="text-sm text-muted-foreground mb-4 flex-1">
                              {project.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mb-4">
                              {project.tags.map((tag) => (
                                <Badge
                                  key={tag}
                                  variant="secondary"
                                  className="bg-primary/10 text-primary border-primary/20"
                                >
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" asChild className="flex-1">
                                <a href={project.link} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="h-4 w-4 mr-2" />
                                  Demo
                                </a>
                              </Button>
                              <Button size="sm" variant="outline" asChild className="flex-1">
                                <a href={project.github} target="_blank" rel="noopener noreferrer">
                                  <Github className="h-4 w-4 mr-2" />
                                  Code
                                </a>
                              </Button>
                            </div>
                          </div>
                        </Card>
                      </motion.div>
                    ))}
                </div>
              </div>
            )}

            {/* All Projects */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects
                .filter((p) => category === 'Semua' || p.category === category)
                .filter((p) => category !== 'Semua' || !p.featured)
                .map((project, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                  >
                    <Card className="overflow-hidden h-full flex flex-col bg-card hover:shadow-lg transition-all">
                      <div className="aspect-video overflow-hidden bg-muted">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform hover:scale-110 duration-300"
                        />
                      </div>
                      <div className="p-5 flex-1 flex flex-col">
                        <h3 className="text-lg mb-2">{project.title}</h3>
                        <p className="text-sm text-muted-foreground mb-4 flex-1 line-clamp-2">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.tags.slice(0, 3).map((tag) => (
                            <Badge
                              key={tag}
                              variant="secondary"
                              className="bg-primary/10 text-primary border-primary/20 text-xs"
                            >
                              {tag}
                            </Badge>
                          ))}
                          {project.tags.length > 3 && (
                            <Badge variant="secondary" className="text-xs">
                              +{project.tags.length - 3}
                            </Badge>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" asChild className="flex-1">
                            <a href={project.link} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </Button>
                          <Button size="sm" variant="outline" asChild className="flex-1">
                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                              <Github className="h-3 w-3" />
                            </a>
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
