import { Card, CardContent } from "@/components/ui/card"
import { Zap, Wifi, Settings, Shield, Users, Award } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Easy Installation",
    description: "Simple plug-and-play setup without complex wiring",
  },
  {
    icon: Wifi,
    title: "No Rewiring",
    description: "Works with your existing electrical setup",
  },
  {
    icon: Settings,
    title: "Feather Touch",
    description: "Responsive touch controls with haptic feedback",
  },
  {
    icon: Users,
    title: "Multi-Control Association",
    description: "Control multiple devices from a single switch",
  },
  {
    icon: Shield,
    title: "Group Devices",
    description: "Create custom groups for seamless control",
  },
  {
    icon: Award,
    title: "4 Years Warranty",
    description: "Comprehensive warranty for peace of mind",
  },
]

export function AboutSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">About SPARSH Smart Touch Switches</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Step into a home that's truly smart with SPARSH Smart Touch Switches. Experience the perfect blend of
            elegance, functionality, and cutting-edge technology that transforms your living space into an intelligent
            environment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
