import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"

const pricingPlans = [
  {
    title: "1BHK Package",
    series: [
      { name: "Premium", price: "₹25,000", originalPrice: "₹33,334" },
      { name: "Edge", price: "₹26,100", originalPrice: "₹34,800" },
      { name: "Royal Edge", price: "₹36,705", originalPrice: "₹48,940" },
    ],
    includes: ["13 Light Controls", "3 Fan Controls", "3 AC Control", "2 IR Remote Included", "Automation - APP control"],
  },
  {
    title: "2BHK Package",
    series: [
      { name: "Premium", price: "₹33,900", originalPrice: "₹45,200" },
      { name: "Edge", price: "₹35,400", originalPrice: "₹47,200" },
      { name: "Royal Edge", price: "₹49,855", originalPrice: "₹66,474" },
    ],
    includes: [
      "18 Light Controls",
      "4 Fan Controls",
      "4 AC Controls",
      "3 IR Remotes Included",
      "Automation - APP control",
    ],
    popular: true,
  },
  {
    title: "3BHK Package",
    series: [
      { name: "Premium", price: "₹42,800", originalPrice: "₹57,067" },
      { name: "Edge", price: "₹44,700", originalPrice: "₹59,600" },
      { name: "Royal Edge", price: "₹63,005", originalPrice: "₹84,007" },
    ],
    includes: [
      "23 Light Controls",
      "5 Fan Controls",
      "5 AC Controls",
      "4 IR Remotes Included",
      "Automation - APP control",
    ],
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Pricing Packages</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Choose the perfect package for your home size. All packages include professional installation and
            comprehensive warranty.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <Card key={index} className={`relative ${plan.popular ? "ring-2 ring-primary shadow-xl scale-105" : ""}`}>
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary">Most Popular</Badge>
              )}

              <CardHeader className="text-center">
                <CardTitle className="text-xl">{plan.title}</CardTitle>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="space-y-4">
                  {plan.series.map((series, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                      <span className="font-medium">{series.name}</span>
                      <div className="text-right">
                        <div className="font-bold text-primary">{series.price}</div>
                        <div className="text-xs text-muted-foreground line-through">{series.originalPrice}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="font-semibold mb-3">Package Includes:</h4>
                  <ul className="space-y-2">
                    {plan.includes.map((item, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <Button className="w-full" variant={plan.popular ? "default" : "outline"}>
                  Get Quote
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            * All prices are exclusive of GST. Installation charges may vary based on location.
          </p>
        </div>
      </div>
    </section>
  )
}
