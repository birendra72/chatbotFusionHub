import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Star, Zap, Users, Brain } from "lucide-react";
import chatgptAvatar from "@/assets/chatgpt-avatar.jpg";
import geminiAvatar from "@/assets/gemini-avatar.jpg";
import copilotAvatar from "@/assets/copilot-avatar.jpg";
import customBotAvatar from "@/assets/custom-bot-avatar.jpg";

const ChatbotCards = () => {
  const chatbots = [
    {
      id: "custom",
      name: "My Custom Chatbot",
      description: "Your personalized AI assistant trained for your specific needs and workflows.",
      avatar: customBotAvatar,
      badge: "Featured",
      badgeVariant: "default" as const,
      features: ["Personalized responses", "Custom training", "Your data"],
      icon: Star,
      color: "from-accent to-accent/80",
      link: "/my-chatbot",
    },
    {
      id: "chatgpt",
      name: "ChatGPT",
      description: "The world's most popular AI assistant for creative writing, coding, and problem-solving.",
      avatar: chatgptAvatar,
      badge: "Popular",
      badgeVariant: "secondary" as const,
      features: ["Creative writing", "Code generation", "Problem solving"],
      icon: Brain,
      color: "from-blue-500 to-blue-600",
      link: "/chatgpt",
    },
    {
      id: "gemini",
      name: "Google Gemini",
      description: "Google's advanced AI model with multimodal capabilities and real-time information access.",
      avatar: geminiAvatar,
      badge: "Advanced",
      badgeVariant: "outline" as const,
      features: ["Multimodal AI", "Real-time data", "Google integration"],
      icon: Zap,
      color: "from-purple-500 to-purple-600",
      link: "/gemini",
    },
    {
      id: "copilot",
      name: "Microsoft Copilot",
      description: "Microsoft's AI assistant integrated with Office 365 and productivity tools.",
      avatar: copilotAvatar,
      badge: "Productivity",
      badgeVariant: "secondary" as const,
      features: ["Office integration", "Productivity boost", "Enterprise ready"],
      icon: Users,
      color: "from-indigo-500 to-indigo-600",
      link: "/copilot",
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Choose Your AI Assistant
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Access the world's leading AI models in one unified platform. 
            Switch between different chatbots based on your specific needs.
          </p>
        </div>

        {/* Chatbot Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">
          {chatbots.map((bot) => {
            const IconComponent = bot.icon;
            return (
              <Card 
                key={bot.id} 
                className="group hover:shadow-large transition-all duration-500 hover:-translate-y-2 bg-gradient-card border-border/50 overflow-hidden"
              >
                <CardContent className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="relative">
                      <img
                        src={bot.avatar}
                        alt={`${bot.name} Avatar`}
                        className="w-16 h-16 rounded-xl object-cover shadow-medium group-hover:shadow-large transition-shadow duration-300"
                      />
                      <div className={`absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-r ${bot.color} rounded-full flex items-center justify-center shadow-medium`}>
                        <IconComponent className="w-4 h-4 text-white" />
                      </div>
                    </div>
                    <Badge variant={bot.badgeVariant} className="text-xs">
                      {bot.badge}
                    </Badge>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {bot.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {bot.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    {bot.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Button 
                    className="w-full group-hover:shadow-medium transition-all duration-300" 
                    variant={bot.id === "custom" ? "default" : "outline"}
                    asChild
                  >
                    <a href={bot.link} className="flex items-center justify-center">
                      Start Chatting
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-primary rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Can't decide? Try them all!
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Experience the power of multiple AI models and find the perfect assistant for each task.
            </p>
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 shadow-large"
            >
              Explore All Features
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChatbotCards;