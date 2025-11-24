import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CustomCard } from "@/components/card-custom"
import { CustomButton } from "@/components/button-custom"
import Link from "next/link"

export const metadata = {
  title: "Portfolio | Avencio",
  description: "Explore our diverse range of successful projects for startups and enterprise clients.",
  openGraph: {
    title: "Portfolio | Avencio",
    description: "Explore our diverse range of successful projects for startups and enterprise clients.",
  },
}

export default function Portfolio() {
  const projects = [
    {
      title: "E-Commerce Platform Redesign",
      category: "Web Design & Development",
      description:
        "Complete redesign and rebuild of an e-commerce platform resulting in 40% increase in conversion rates.",
      image: "/e-commerce-concept.png",
      tags: ["React", "Next.js", "Tailwind CSS", "Payment Integration"],
    },
    {
      title: "SaaS Analytics Dashboard",
      category: "Software Development",
      description: "Full-stack analytics platform for tracking business metrics and insights in real-time.",
      image: "/saas-dashboard-overview.png",
      tags: ["React", "Node.js", "PostgreSQL", "Data Visualization"],
    },
    {
      title: "Digital Platform Modernization",
      category: "System Architecture",
      description: "Migration of legacy system to modern cloud infrastructure with improved performance.",
      image: "/digital-platform.png",
      tags: ["Cloud Infrastructure", "DevOps", "Docker", "Kubernetes"],
    },
    {
      title: "Mobile App Development",
      category: "Mobile Development",
      description: "Native iOS and Android application for fitness tracking and community engagement.",
      image: "/mobile-app-interface.jpg",
      tags: ["React Native", "Firebase", "User Authentication"],
    },
    {
      title: "Content Management System",
      category: "Web Development",
      description: "Custom CMS built for managing complex content workflows for a media company.",
      image: "/cms-dashboard.jpg",
      tags: ["Next.js", "Headless CMS", "Content API", "SEO Optimization"],
    },
    {
      title: "Real-time Collaboration Tool",
      category: "Full-Stack Development",
      description: "Web-based collaboration platform with real-time sync and team management features.",
      image: "/collaboration-platform.jpg",
      tags: ["WebSockets", "React", "Node.js", "Redis"],
    },
  ]

  const categories = [
    "All",
    "Web Design & Development",
    "Software Development",
    "System Architecture",
    "Mobile Development",
  ]

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Page Header */}
        <section className="py-16 px-6 bg-secondary/50">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl font-bold mb-4">Our Portfolio</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Explore our successful projects across web design, development, and digital transformation.
            </p>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-12 px-6 bg-background border-b border-border">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap gap-4 justify-center">
              {categories.map((category, index) => (
                <CustomButton key={index} variant={index === 0 ? "primary" : "outline"} className="text-sm">
                  {category}
                </CustomButton>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-20 px-6 bg-background">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <CustomCard key={index} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="h-48 bg-muted rounded-lg mb-4 overflow-hidden">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </div>
                  <p className="text-sm text-primary font-medium mb-2">{project.category}</p>
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </CustomCard>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 px-6 bg-secondary/30">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-5xl font-bold text-primary mb-2">50+</div>
                <p className="text-muted-foreground">Projects Completed</p>
              </div>
              <div>
                <div className="text-5xl font-bold text-primary mb-2">40+</div>
                <p className="text-muted-foreground">Happy Clients</p>
              </div>
              <div>
                <div className="text-5xl font-bold text-primary mb-2">6+</div>
                <p className="text-muted-foreground">Years of Experience</p>
              </div>
              <div>
                <div className="text-5xl font-bold text-primary mb-2">20+</div>
                <p className="text-muted-foreground">Team Members</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-6 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">Interested in Working Together?</h2>
            <p className="text-xl mb-8 text-pretty text-primary-foreground/90">
              Let's create something amazing. Get in touch with our team today.
            </p>
            <Link href="/contact">
              <CustomButton variant="secondary" size="lg">
                Start Your Project
              </CustomButton>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
