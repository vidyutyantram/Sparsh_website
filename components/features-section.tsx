import { Card, CardContent } from "@/components/ui/card"
import { Lightbulb, Blinds, Bell, Smartphone } from "lucide-react"

const features = [
  {
    icon: Lightbulb,
    title: "Dimmer Control",
    description: "Smooth brightness control with precise dimming capabilities for perfect ambiance",
    image: "/dimmer_module_villa_side_wall.png",
  },
  {
    icon: Blinds,
    title: "Curtain Control",
    description: "Motorized curtain control with stop-anywhere functionality for ultimate convenience",
    image: "/curtain_control_switch.png",
  },
  {
    icon: Bell,
    title: "Smart Door Bell",
    description: "LED indicator with stylish design, integrating seamlessly with your smart home",
    image: "/door_bell.png",
  },
  {
    icon: Smartphone,
    title: "IR Remote & Blaster",
    description: "Control all your IR devices remotely through the smart switch interface",
    image: "/IR_remote&blaster.png",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Smart Features & Add-Ons</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Enhance your smart home experience with our advanced features and add-on modules designed for complete home
            automation.
          </p>
        </div>

        <div className="space-y-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
            >
              <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                <Card className="h-full">
                  <CardContent className="p-8">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                    <p className="text-muted-foreground text-lg leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </div>

              <div className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                <div className="relative">
                  <img
                    src={feature.image || "/placeholder.svg"}
                    alt={feature.title}
                    className="w-full rounded-2xl shadow-lg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
