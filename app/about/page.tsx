import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CustomCard } from "@/components/card-custom"
import { CustomButton } from "@/components/button-custom"
import Link from "next/link"

export const metadata = {
  title: "About Linkific | Our Story & Team",
  description:
    "Learn about Linkific and our team of passionate designers and developers dedicated to delivering innovative solutions.",
  openGraph: {
    title: "About Linkific | Our Story & Team",
    description:
      "Learn about Linkific and our team of passionate designers and developers dedicated to delivering innovative solutions.",
  },
}

export default function About() {
  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "Creative Director",
      bio: "Lead designer with 10+ years of experience in digital design",
      image: "/placeholder.svg?key=team1",
    },
    {
      name: "Chandra Sekhar",
      role: "Technical Lead",
      bio: "Full-stack developer specializing in scalable architecture",
      image: "/placeholder.svg?key=team2",
    },
    {
      name: "Emily Rodriguez",
      role: "Product Manager",
      bio: "Strategic thinker focused on user-centered design principles",
      image: "/placeholder.svg?key=team3",
    },
    {
      name: "David Park",
      role: "UX Specialist",
      bio: "Passionate about creating intuitive and accessible interfaces",
      image: "/placeholder.svg?key=team4",
    },
  ]

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Page Header */}
        <section className="py-16 px-6 bg-secondary/50">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl font-bold mb-4">About Linkific</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              We're a team of creative and technical professionals dedicated to delivering innovative digital solutions
              that drive business growth.
            </p>
          </div>
        </section>

        {/* Company Story */}
        <section className="py-20 px-6 bg-background">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-4xl font-bold mb-6">Our Story</h2>
                <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                  Founded in 2018, Linkific started with a simple mission: to bridge the gap between design and
                  technology. We believed that great products come from the collaboration of talented designers and
                  engineers who share a passion for excellence.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Today, we've grown to become a trusted partner for businesses looking to transform their digital
                  presence. Our portfolio spans startups to enterprise clients, and we've consistently delivered
                  solutions that exceed expectations.
                </p>
              </div>
              <div className="bg-muted rounded-lg h-96 flex items-center justify-center">
                <img
                  src="/office-team-collaboration.jpg"
                  alt="Team collaboration"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 px-6 bg-secondary/30">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
              <CustomCard>
                <h3 className="text-3xl font-bold mb-4 text-primary">Our Mission</h3>
                <p className="text-lg text-foreground leading-relaxed">
                  To empower businesses through innovative digital solutions that combine strategic thinking, creative
                  design, and technical excellence. We aim to be the partner of choice for organizations seeking
                  transformative growth.
                </p>
              </CustomCard>
              <CustomCard>
                <h3 className="text-3xl font-bold mb-4 text-primary">Our Vision</h3>
                <p className="text-lg text-foreground leading-relaxed">
                  A world where technology and design work seamlessly together to create meaningful experiences. We
                  envision a future where innovation is accessible to businesses of all sizes.
                </p>
              </CustomCard>
            </div>

            {/* Values */}
            <div className="mt-20">
              <h3 className="text-3xl font-bold mb-12 text-center">Our Core Values</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <CustomCard className="text-center">
                  <div className="text-5xl mb-4">🎨</div>
                  <h4 className="text-2xl font-semibold mb-2">Creativity</h4>
                  <p className="text-muted-foreground">
                    We believe in pushing boundaries and exploring new possibilities in design and technology.
                  </p>
                </CustomCard>
                <CustomCard className="text-center">
                  <div className="text-5xl mb-4">🤝</div>
                  <h4 className="text-2xl font-semibold mb-2">Collaboration</h4>
                  <p className="text-muted-foreground">
                    Our best work happens when we work closely with our clients as true partners.
                  </p>
                </CustomCard>
                <CustomCard className="text-center">
                  <div className="text-5xl mb-4">⭐</div>
                  <h4 className="text-2xl font-semibold mb-2">Excellence</h4>
                  <p className="text-muted-foreground">
                    We maintain the highest standards in everything we do, from code to design.
                  </p>
                </CustomCard>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 px-6 bg-background">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Meet Our Team</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A diverse group of talented professionals united by a passion for creating exceptional digital
                experiences.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <CustomCard key={index} className="text-center">
                  <div className="h-40 bg-muted rounded-lg mb-4 overflow-hidden">
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-2">{member.role}</p>
                  <p className="text-muted-foreground text-sm">{member.bio}</p>
                </CustomCard>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-6 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">Want to Work With Us?</h2>
            <p className="text-xl mb-8 text-pretty text-primary-foreground/90">
              We'd love to hear about your project and how we can help bring your vision to life.
            </p>
            <Link href="/contact">
              <CustomButton variant="secondary" size="lg">
                Get in Touch
              </CustomButton>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
