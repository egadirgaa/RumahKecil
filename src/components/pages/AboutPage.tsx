import { motion } from 'motion/react';
import { Card } from '../ui/card';
import { Github, Linkedin, Mail, MapPin, Calendar, Coffee } from 'lucide-react';
import { Button } from '../ui/button';

export function AboutPage() {
  const stats = [
    { label: 'Tahun Pengalaman', value: '3+' },
    { label: 'Proyek Selesai', value: '50+' },
    { label: 'Klien Puas', value: '30+' },
    { label: 'Kopi/Hari', value: '∞' },
  ];

  const facts = [
    { icon: MapPin, label: 'Lokasi', value: 'Jakarta, Indonesia' },
    { icon: Calendar, label: 'Tersedia', value: 'Full-time & Freelance' },
    { icon: Coffee, label: 'Jam Produktif', value: '09:00 - 18:00 WIB' },
  ];

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div>
            <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm mb-4">
              👋 Halo, saya
            </span>
            <h1 className="text-4xl lg:text-5xl mb-4">
              Ega Prasetya
            </h1>
            <h2 className="text-2xl lg:text-3xl text-primary mb-6">
              Full Stack Developer
            </h2>
            <p className="text-muted-foreground text-lg mb-6">
              Passionate developer yang mencintai proses menciptakan pengalaman web yang indah, 
              fungsional, dan user-friendly. Spesialisasi dalam React, TypeScript, dan teknologi modern.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button asChild className="bg-primary hover:bg-primary/90">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" />
                GitHub
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-2 h-4 w-4" />
                LinkedIn
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="mailto:your.email@example.com">
                <Mail className="mr-2 h-4 w-4" />
                Email
              </a>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-2xl blur-2xl opacity-30" />
            <img
              src="https://images.unsplash.com/photo-1737575655055-e3967cbefd03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkZXZlbG9wZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjI1MDU0NTR8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Profile"
              className="relative w-full max-w-md rounded-2xl shadow-2xl"
            />
          </div>
        </motion.div>
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
      >
        {stats.map((stat, index) => (
          <Card
            key={index}
            className="p-6 text-center bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20"
          >
            <div className="text-3xl lg:text-4xl mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {stat.value}
            </div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
          </Card>
        ))}
      </motion.div>

      {/* About Me */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid lg:grid-cols-3 gap-6 mb-8"
      >
        <Card className="lg:col-span-2 p-6 bg-card">
          <h3 className="text-2xl mb-4">Tentang Saya</h3>
          <div className="space-y-4 text-muted-foreground">
            <p>
              Halo! Saya seorang Full Stack Developer dengan passion yang kuat dalam menciptakan 
              solusi web yang inovatif dan efisien. Dengan pengalaman lebih dari 3 tahun, saya telah 
              bekerja pada berbagai proyek mulai dari startup hingga perusahaan enterprise.
            </p>
            <p>
              Saya percaya bahwa kode yang baik bukan hanya tentang functionality, tetapi juga tentang 
              readability, maintainability, dan user experience. Saya selalu berusaha untuk menulis 
              kode yang clean dan mengikuti best practices dalam software development.
            </p>
            <p>
              Di luar coding, saya senang belajar teknologi baru, berkontribusi ke open source projects, 
              dan berbagi pengetahuan dengan komunitas developer. Saya juga gemar membaca tech blogs 
              dan mengikuti perkembangan terbaru dalam dunia web development.
            </p>
          </div>
        </Card>

        <div className="space-y-4">
          {facts.map((fact, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <Card className="p-4 bg-card hover:bg-muted/50 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <fact.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">{fact.label}</div>
                    <div>{fact.value}</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Interests */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="p-6 bg-card">
          <h3 className="text-2xl mb-4">Minat & Hobi</h3>
          <div className="flex flex-wrap gap-3">
            {[
              '💻 Coding',
              '📚 Tech Blogs',
              '🎮 Gaming',
              '🎨 UI/UX Design',
              '☕ Kopi',
              '🎵 Musik',
              '📱 Gadget',
              '🌱 Open Source',
              '🏃 Olahraga',
              '✈️ Traveling',
            ].map((interest, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.05 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-4 py-2 bg-primary/10 rounded-lg border border-primary/20 text-sm hover:bg-primary/20 transition-colors cursor-default"
              >
                {interest}
              </motion.span>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
