import { Card, CardContent } from "@/components/ui/card"

const integrations = [
  {
    name: "Amazon Alexa",
    logo: "/amazon-alexa-logo.jpg",
    description: "Voice control your switches with Alexa commands",
  },
  {
    name: "Google Assistant",
    logo: "/Google-assistant-logo.png",
    description: "Seamless integration with Google Home ecosystem",
  },
  {
    name: "Smart Life App",
    logo: "/Smart-Life-logo.jpg",
    description: "Complete control through mobile application",
  },
]

export function IntegrationsSection() {
  return (
    <section id="integrations" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Smart Integrations</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Connect your SPARSH switches with popular smart home platforms for voice control and automated routines.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {integrations.map((integration, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <img
                    src={integration.logo || "/placeholder.svg"}
                    alt={integration.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">{integration.name}</h3>
                <p className="text-muted-foreground">{integration.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-4 bg-card p-6 rounded-2xl shadow-lg">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-2xl">🎤</span>
            </div>
            <div className="text-left">
              <h4 className="font-semibold">Voice Commands</h4>
              <p className="text-sm text-muted-foreground">"Hey Google, turn on living room lights"</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
