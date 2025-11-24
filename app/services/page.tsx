import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CustomCard } from "@/components/card-custom"
import { CustomButton } from "@/components/button-custom"
import Link from "next/link"
import { Zap, Users, Target, Code, Palette, Rocket } from "lucide-react"

export const metadata = {
  title: "Services | Linkific",
  description: "Explore our comprehensive range of design and development services tailored to your business needs.",
  openGraph: {
    title: "Services | Linkific",
    description: "Explore our comprehensive range of design and development services tailored to your business needs.",
  },
}

export default function Services() {
  const services = [
    {
      title: "Strategic Design",
      description:
        "We start by understanding your business goals and creating design strategies that align with your vision.",
      features: ["User Research & Analysis", "Wireframing & Prototyping", "Visual Design", "Design Systems"],
      icon: Palette,
    },
    {
      title: "Development",
      description: "Full-stack development services using modern technologies and best practices.",
      features: ["Frontend Development", "Backend Development", "Database Design", "API Integration"],
      icon: Code,
    },
    {
      title: "Consulting",
      description: "Expert guidance on digital transformation, technology selection, and optimization.",
      features: ["Technology Strategy", "Architecture Review", "Performance Optimization", "Security Audits"],
      icon: Target,
    },
    {
      title: "Product Management",
      description: "End-to-end product development from concept to launch.",
      features: ["Product Strategy", "Feature Prioritization", "Analytics & Metrics", "User Feedback Loop"],
      icon: Rocket,
    },
    {
      title: "Team Augmentation",
      description: "Extend your team with our specialized designers and developers.",
      features: ["Flexible Staffing", "Skill-Specific Support", "Knowledge Transfer", "Seamless Integration"],
      icon: Users,
    },
    {
      title: "Maintenance & Support",
      description: "Ongoing support and maintenance to keep your digital products running smoothly.",
      features: ["Bug Fixes", "Performance Monitoring", "Security Updates", "24/7 Support"],
      icon: Zap,
    },
  ]

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Page Header */}
        <section className="py-16 px-6 bg-secondary/50">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl font-bold mb-4">Our Services</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Comprehensive solutions designed to help your business thrive in the digital landscape.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 px-6 bg-background">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => {
                const Icon = service.icon
                return (
                  <CustomCard key={index}>
                    <Icon className="w-12 h-12 text-primary mb-4" />
                    <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground mb-6">{service.description}</p>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm text-primary mb-3">Key Features:</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex gap-2 text-sm">
                            <span className="text-primary font-bold">•</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CustomCard>
                )
              })}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 px-6 bg-secondary/30">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Our Process</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  number: "01",
                  title: "Discovery",
                  description: "We dive deep into understanding your business, goals, and challenges.",
                },
                {
                  number: "02",
                  title: "Strategy",
                  description: "We create a strategic roadmap aligned with your objectives.",
                },
                {
                  number: "03",
                  title: "Execution",
                  description: "Our team brings the strategy to life with meticulous attention to detail.",
                },
                {
                  number: "04",
                  title: "Optimization",
                  description: "We continuously improve and optimize for better results.",
                },
              ].map((step, index) => (
                <div key={index} className="relative">
                  <CustomCard className="text-center">
                    <div className="text-5xl font-bold text-primary mb-4">{step.number}</div>
                    <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                  </CustomCard>
                  {index < 3 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                      <div className="w-6 h-0.5 bg-border"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="py-20 px-6 bg-background">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Our Tech Stack</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div>
                <h3 className="text-2xl font-semibold mb-6">Frontend</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li>React & Next.js</li>
                  <li>TypeScript</li>
                  <li>Tailwind CSS</li>
                  <li>Responsive Design</li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-6">Backend</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li>Node.js & Express</li>
                  <li>PostgreSQL</li>
                  <li>REST & GraphQL APIs</li>
                  <li>Cloud Deployment</li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-6">Tools & Practices</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li>Git & GitHub</li>
                  <li>CI/CD Pipelines</li>
                  <li>Testing & QA</li>
                  <li>Agile Methodology</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-6 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Business?</h2>
            <p className="text-xl mb-8 text-pretty text-primary-foreground/90">
              Let's discuss which services are right for your needs.
            </p>
            <Link href="/contact">
              <CustomButton variant="secondary" size="lg">
                Schedule a Consultation
              </CustomButton>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
