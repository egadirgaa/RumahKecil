import { motion } from 'motion/react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Mail, MapPin, Phone, Send, Github, Linkedin, Twitter, Globe } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Terima kasih! Pesan Anda telah terkirim. Saya akan segera menghubungi Anda.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'your.email@example.com',
      link: 'mailto:your.email@example.com',
    },
    {
      icon: Phone,
      title: 'Telepon',
      value: '+62 812 3456 7890',
      link: 'tel:+6281234567890',
    },
    {
      icon: MapPin,
      title: 'Lokasi',
      value: 'Jakarta, Indonesia',
      link: '#',
    },
    {
      icon: Globe,
      title: 'Website',
      value: 'egaprasetya.dev',
      link: 'https://egaprasetya.dev',
    },
  ];

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: 'https://github.com', username: '@egaprasetya' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com', username: 'Ega Prasetya' },
    { icon: Twitter, label: 'Twitter', href: 'https://twitter.com', username: '@egaprasetya' },
    { icon: Mail, label: 'Email', href: 'mailto:your.email@example.com', username: 'your.email@example.com' },
  ];

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl mb-4">Hubungi Saya</h1>
        <p className="text-muted-foreground text-lg">
          Punya proyek atau ingin berdiskusi? Jangan ragu untuk menghubungi saya
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-6 bg-card">
            <h2 className="text-2xl mb-6">Kirim Pesan</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block mb-2 text-sm">
                  Nama Lengkap
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block mb-2 text-sm">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div>
                <label htmlFor="subject" className="block mb-2 text-sm">
                  Subjek
                </label>
                <Input
                  id="subject"
                  type="text"
                  placeholder="Tentang apa pesan ini?"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block mb-2 text-sm">
                  Pesan
                </label>
                <Textarea
                  id="message"
                  placeholder="Tulis pesan Anda di sini..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  className="min-h-[150px]"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Send className="mr-2 h-4 w-4" />
                Kirim Pesan
              </Button>
            </form>
          </Card>
        </motion.div>

        {/* Contact Info & Social */}
        <div className="space-y-6">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="p-6 bg-card">
              <h2 className="text-2xl mb-6">Informasi Kontak</h2>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={index}
                    href={info.link}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    whileHover={{ x: 4 }}
                    className="flex items-start gap-4 group"
                    target={info.link.startsWith('http') ? '_blank' : undefined}
                    rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      <info.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">{info.title}</div>
                      <div className="group-hover:text-primary transition-colors">{info.value}</div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="p-6 bg-card">
              <h2 className="text-2xl mb-6">Media Sosial</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="flex items-center gap-3 p-4 rounded-lg bg-muted/50 hover:bg-primary/10 hover:border-primary/30 border border-transparent transition-all"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <social.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm mb-0.5">{social.label}</div>
                      <div className="text-xs text-muted-foreground">{social.username}</div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Availability */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                <span className="text-primary">Tersedia untuk Proyek</span>
              </div>
              <p className="text-muted-foreground mb-4">
                Saya saat ini terbuka untuk proyek freelance, kontrak, dan kolaborasi. 
                Mari kita ciptakan sesuatu yang luar biasa bersama!
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-primary/10 rounded-full text-sm text-primary border border-primary/20">
                  Full-time
                </span>
                <span className="px-3 py-1 bg-primary/10 rounded-full text-sm text-primary border border-primary/20">
                  Part-time
                </span>
                <span className="px-3 py-1 bg-primary/10 rounded-full text-sm text-primary border border-primary/20">
                  Freelance
                </span>
                <span className="px-3 py-1 bg-primary/10 rounded-full text-sm text-primary border border-primary/20">
                  Konsultasi
                </span>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
