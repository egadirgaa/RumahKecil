import { motion } from 'motion/react';
import { Card } from '../ui/card';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

export function SkillsPage() {
  const skillCategories = [
    {
      category: 'Frontend',
      skills: [
        { name: 'React', level: 95, experience: '3 years' },
        { name: 'TypeScript', level: 90, experience: '2.5 years' },
        { name: 'Next.js', level: 85, experience: '2 years' },
        { name: 'Tailwind CSS', level: 95, experience: '3 years' },
        { name: 'Vue.js', level: 80, experience: '1.5 years' },
        { name: 'HTML/CSS', level: 95, experience: '4 years' },
      ],
    },
    {
      category: 'Backend',
      skills: [
        { name: 'Node.js', level: 85, experience: '2.5 years' },
        { name: 'Express', level: 85, experience: '2.5 years' },
        { name: 'PostgreSQL', level: 80, experience: '2 years' },
        { name: 'MongoDB', level: 75, experience: '2 years' },
        { name: 'REST API', level: 90, experience: '3 years' },
        { name: 'GraphQL', level: 70, experience: '1 year' },
      ],
    },
    {
      category: 'Tools',
      skills: [
        { name: 'Git', level: 90, experience: '3 years' },
        { name: 'Docker', level: 75, experience: '1.5 years' },
        { name: 'AWS', level: 70, experience: '1 year' },
        { name: 'Vercel', level: 85, experience: '2 years' },
        { name: 'Figma', level: 80, experience: '2 years' },
        { name: 'CI/CD', level: 75, experience: '1.5 years' },
      ],
    },
  ];

  const otherSkills = [
    'JavaScript', 'Python', 'Redux', 'Zustand', 'React Query',
    'Prisma', 'Drizzle', 'Jest', 'Cypress', 'Webpack', 'Vite',
    'Linux', 'Nginx', 'Agile', 'Scrum', 'Supabase', 'Firebase',
  ];

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl mb-4">Keahlian & Teknologi</h1>
        <p className="text-muted-foreground text-lg">
          Berikut adalah teknologi dan tools yang saya kuasai dalam pengembangan software
        </p>
      </motion.div>

      <Tabs defaultValue="Frontend" className="mb-8">
        <TabsList className="grid w-full grid-cols-3 mb-6">
          {skillCategories.map((cat) => (
            <TabsTrigger key={cat.category} value={cat.category}>
              {cat.category}
            </TabsTrigger>
          ))}
        </TabsList>

        {skillCategories.map((category, catIndex) => (
          <TabsContent key={category.category} value={category.category}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid md:grid-cols-2 gap-6"
            >
              {category.skills.map((skill, skillIndex) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: skillIndex * 0.1 }}
                >
                  <Card className="p-6 bg-card hover:shadow-lg transition-all">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-lg mb-1">{skill.name}</h3>
                        <p className="text-sm text-muted-foreground">{skill.experience} pengalaman</p>
                      </div>
                      <span className="text-2xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        {skill.level}%
                      </span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Other Technologies */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="p-6 bg-card">
          <h2 className="text-2xl mb-6">Teknologi Lainnya</h2>
          <div className="flex flex-wrap gap-3">
            {otherSkills.map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.02 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-4 py-2 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg border border-primary/20 text-sm hover:border-primary/50 transition-all cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Certifications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8"
      >
        <Card className="p-6 bg-card">
          <h2 className="text-2xl mb-6">Sertifikasi & Pencapaian</h2>
          <div className="space-y-4">
            {[
              {
                title: 'AWS Certified Developer - Associate',
                issuer: 'Amazon Web Services',
                year: '2024',
              },
              {
                title: 'React Developer Professional Certificate',
                issuer: 'Meta',
                year: '2023',
              },
              {
                title: 'Full Stack Web Development',
                issuer: 'freeCodeCamp',
                year: '2022',
              },
            ].map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🏆</span>
                </div>
                <div>
                  <h4 className="mb-1">{cert.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {cert.issuer} • {cert.year}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
