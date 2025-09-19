import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Users, Lightbulb, Rocket, ArrowRight } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To democratize AI access by providing a unified platform where everyone can harness the power of multiple AI assistants."
    },
    {
      icon: Users,
      title: "User-Centric",
      description: "We believe in putting users first, creating intuitive experiences that make AI accessible to everyone, regardless of technical expertise."
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Constantly pushing boundaries to integrate the latest AI technologies and provide cutting-edge solutions for modern challenges."
    },
    {
      icon: Rocket,
      title: "Performance",
      description: "Delivering fast, reliable, and seamless interactions across all AI models with enterprise-grade security and privacy."
    }
  ];

  const team = [
    {
      name: "AI Integration Specialist",
      role: "Seamlessly connecting multiple AI models",
      description: "Expert in API integrations and AI model optimization"
    },
    {
      name: "User Experience Designer", 
      role: "Crafting intuitive interfaces",
      description: "Focused on making AI accessible to everyone"
    },
    {
      name: "Security Engineer",
      role: "Protecting your data and privacy",
      description: "Ensuring enterprise-grade security standards"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted/30 to-background">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Chatbot Fusion Hub
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            We're revolutionizing how people interact with AI by creating a single, 
            unified platform that brings together the world's most powerful chatbots.
          </p>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Our Vision
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                In a world where AI assistants are scattered across different platforms, 
                we saw the need for a unified hub. Chatbot Fusion Hub was born from the 
                idea that users shouldn't have to switch between multiple apps to access 
                different AI capabilities.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Whether you need ChatGPT's creativity, Gemini's multimodal capabilities, 
                Copilot's productivity features, or your own custom chatbot, everything 
                should be accessible from one seamless interface.
              </p>
              <Button className="bg-gradient-primary hover:shadow-glow transition-all duration-300">
                Join Our Mission
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              <Card className="bg-gradient-card border-border/50 shadow-medium">
                <CardContent className="p-8">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-primary mb-2">4+</div>
                    <div className="text-muted-foreground">AI Models Integrated</div>
                  </div>
                </CardContent>
              </Card>
              <div className="grid grid-cols-2 gap-6">
                <Card className="bg-gradient-card border-border/50 shadow-medium">
                  <CardContent className="p-6 text-center">
                    <div className="text-2xl font-bold text-primary mb-1">∞</div>
                    <div className="text-sm text-muted-foreground">Possibilities</div>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-card border-border/50 shadow-medium">
                  <CardContent className="p-6 text-center">
                    <div className="text-2xl font-bold text-primary mb-1">24/7</div>
                    <div className="text-sm text-muted-foreground">Available</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              What Drives Us
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our core values shape everything we do, from product development to customer support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="group hover:shadow-large transition-all duration-500 hover:-translate-y-2 bg-gradient-card border-border/50">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-medium group-hover:shadow-glow transition-shadow duration-300">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Built by Experts
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our team combines expertise in AI, user experience, and security to deliver the best platform possible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="group hover:shadow-large transition-all duration-500 hover:-translate-y-2 bg-gradient-card border-border/50">
                <CardContent className="p-8 text-center">
                  <div className="w-20 h-20 bg-gradient-primary rounded-full mx-auto mb-6 flex items-center justify-center text-2xl font-bold text-white shadow-medium">
                    {member.name.charAt(0)}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                  <p className="text-primary font-medium mb-4">{member.role}</p>
                  <p className="text-muted-foreground">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-primary rounded-3xl p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Experience the Future of AI?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join thousands of users who have already discovered the power of unified AI assistance.
            </p>
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-large">
              Get Started Today
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;