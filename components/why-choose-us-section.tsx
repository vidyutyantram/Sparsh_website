import { Card, CardContent } from "@/components/ui/card"
import { Award, Shield, MapPin, Zap } from "lucide-react"

const reasons = [
  {
    icon: MapPin,
    title: "Made in India",
    description: "Proudly manufactured in India with world-class quality standards",
    badge: "/Make-in-India.jpg",
  },
  {
    icon: Award,
    title: "ISO Certified",
    description: "ISO 9001:2015 certified manufacturing processes and quality control",
    badge: "/ISO.png",
  },
  {
    icon: Shield,
    title: "4 Years Warranty",
    description: "Comprehensive warranty coverage for complete peace of mind",
    badge: "/4years-warranty.jpg",
  },
  {
    icon: Zap,
    title: "Reliability & Scalability",
    description: "Future-proof technology that grows with your smart home needs",
    badge: "/reliability-and-scalability-icon.jpg",
  },
]

export function WhyChooseUsSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Why Choose SPARSH?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Experience the difference with our commitment to quality, innovation, and customer satisfaction.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 mx-auto mb-4">
                  <img
                    src={reason.badge || "/placeholder.svg"}
                    alt={reason.title}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <reason.icon className="h-5 w-5 text-primary" />
                </div>

                <h3 className="text-lg font-semibold mb-3">{reason.title}</h3>
                <p className="text-muted-foreground text-sm">{reason.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
