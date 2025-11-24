import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CustomButton } from "@/components/button-custom"
import { CustomCard } from "@/components/card-custom"
import { ArrowRight, Zap, Users, Target } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Linkific | Modern Business Solutions",
  description: "Crafting innovative solutions for modern businesses through strategic design and development.",
  openGraph: {
    title: "Linkific | Modern Business Solutions",
    description: "Crafting innovative solutions for modern businesses through strategic design and development.",
    type: "website",
  },
}

export default function Home() {
  const services = [
    {
      title: "Strategic Design",
      description: "Thoughtful design solutions that align with your business goals and create lasting impact.",
      icon: Target,
    },
    {
      title: "Development",
      description: "Robust, scalable applications built with cutting-edge technology and best practices.",
      icon: Zap,
    },
    {
      title: "Consulting",
      description: "Expert guidance to navigate digital transformation and optimize your operations.",
      icon: Users,
    },
  ]

  const portfolio = [
    {
      title: "Digital Platform Redesign",
      description: "Complete redesign and development of customer-facing platform",
      image: "/digital-platform.png",
    },
    {
      title: "E-Commerce Solution",
      description: "Full-stack e-commerce platform with custom features",
      image: "/e-commerce-concept.png",
    },
    {
      title: "SaaS Dashboard",
      description: "Analytics and management dashboard for enterprise clients",
      image: "/saas-dashboard-overview.png",
    },
  ]

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="min-h-[600px] flex items-center justify-center py-20 px-6 bg-gradient-to-br from-background via-background to-secondary">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              Innovative Solutions for Modern Businesses
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
              We transform your ideas into powerful digital experiences. From strategic design to full-stack
              development, we deliver excellence.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="/contact">
                <CustomButton size="lg" className="group">
                  Get Started
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </CustomButton>
              </Link>
              <Link href="/portfolio">
                <CustomButton variant="outline" size="lg">
                  View Our Work
                </CustomButton>
              </Link>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 px-6 bg-background">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Our Services</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Comprehensive solutions tailored to your business needs
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((service, index) => {
                const Icon = service.icon
                return (
                  <CustomCard key={index} className="text-center">
                    <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h3 className="text-2xl font-semibold mb-2">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CustomCard>
                )
              })}
            </div>
            <div className="text-center mt-12">
              <Link href="/services">
                <CustomButton variant="secondary">View All Services</CustomButton>
              </Link>
            </div>
          </div>
        </section>

        {/* Portfolio Preview Section */}
        <section className="py-20 px-6 bg-secondary/30">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                See how we've helped clients achieve their goals
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {portfolio.map((project, index) => (
                <CustomCard key={index} className="overflow-hidden hover:scale-105 transition-transform cursor-pointer">
                  <div className="h-48 bg-muted rounded-lg mb-4 overflow-hidden">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground">{project.description}</p>
                </CustomCard>
              ))}
            </div>
            <div className="text-center">
              <Link href="/portfolio">
                <CustomButton>View Full Portfolio</CustomButton>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-6 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-xl mb-8 text-pretty text-primary-foreground/90">
              Let's discuss your project and how we can help bring your vision to life.
            </p>
            <Link href="/contact">
              <CustomButton variant="secondary" size="lg">
                Contact Us Today
              </CustomButton>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
