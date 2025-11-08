import { motion } from 'motion/react';
import { Code2, Palette, Rocket, Heart } from 'lucide-react';
import { Card } from './ui/card';

export function About() {
  const highlights = [
    {
      icon: Code2,
      title: 'Clean Code',
      description: 'Menulis kode yang bersih, maintainable, dan mudah dipahami',
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Menciptakan pengalaman pengguna yang intuitif dan menarik',
    },
    {
      icon: Rocket,
      title: 'Performance',
      description: 'Optimasi aplikasi untuk performa terbaik',
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Passionate tentang teknologi dan terus belajar hal baru',
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary/10 rounded-full border border-primary/20 text-primary mb-4">
            Tentang Saya
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-6">
            Mengenal Lebih Dekat
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Saya adalah seorang developer yang passionate dalam menciptakan solusi digital yang inovatif
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="text-2xl sm:text-3xl">
              Full Stack Developer dengan 
              <span className="text-primary"> Passion untuk Excellence</span>
            </h3>
            <p className="text-muted-foreground">
              Saya memiliki pengalaman dalam mengembangkan aplikasi web dari konsep hingga deployment. 
              Dengan keahlian di frontend dan backend, saya dapat menciptakan solusi end-to-end yang 
              efisien dan scalable.
            </p>
            <p className="text-muted-foreground">
              Saya selalu tertarik untuk belajar teknologi baru dan mengikuti best practices dalam 
              pengembangan software. Saat ini fokus pada React, TypeScript, Node.js, dan teknologi 
              modern lainnya.
            </p>
            <div className="flex flex-wrap gap-3">
              {['React', 'TypeScript', 'Next.js', 'Node.js', 'Tailwind CSS', 'PostgreSQL'].map((tech) => (
                <motion.span
                  key={tech}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="px-4 py-2 bg-primary/10 rounded-lg border border-primary/20 text-primary"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid sm:grid-cols-2 gap-4 lg:gap-6"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="p-6 h-full bg-card hover:bg-muted/50 transition-all duration-300 border-border hover:border-primary/50">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8"
        >
          {[
            { value: '3+', label: 'Tahun Pengalaman' },
            { value: '50+', label: 'Proyek Selesai' },
            { value: '30+', label: 'Klien Puas' },
            { value: '100%', label: 'Commitment' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center p-6 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20"
            >
              <div className="text-3xl lg:text-4xl mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
