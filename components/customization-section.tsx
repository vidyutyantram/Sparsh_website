"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const frameColors = [
  { name: "Rose Gold", color: "#C28872", hex: "#C28872" },
  { name: "Gold", color: "#fce624ff", hex: "#fce624ff" },
  { name: "Silver", color: "#C0C0C0", hex: "#C0C0C0" },
  { name: "Black", color: "#000000", hex: "#000000" },
  { name: "Chrome", color: "#FFFFFF", hex: "#FFFFFF" },
]

const panelColors = [
  { name: "Blue", color: "#3B82F6", hex: "#3B82F6" },
  { name: "White", color: "#FFFFFF", hex: "#FFFFFF" },
  { name: "Grey", color: "#6B7280", hex: "#6B7280" },
  { name: "Black", color: "#000000", hex: "#000000" },
  { name: "Gold", color: "#fce624ff", hex: "#fce624ff" },
]

const switchConfigurations = [
  { count: 2, name: "2M", width: "w-32", height: "h-32", layout: "grid-cols-2" }, 
  { count: 4, name: "4M", width: "w-32", height: "h-32", layout: "grid-cols-2" }, 
  { count: 6, name: "6M", width: "w-48", height: "h-32", layout: "grid-cols-3" }, 
  { count: 8, name: "8M", width: "w-48", height: "h-40", layout: "grid-cols-4" }, 
  { count: 12, name: "12M", width: "w-64", height: "h-48", layout: "grid-cols-4" }, 
  { count: 18, name: "18M", width: "w-80", height: "h-64", layout: "grid-cols-6" }
]

export function CustomizationSection() {
  const [selectedFrame, setSelectedFrame] = useState(frameColors[0])
  const [selectedPanel, setSelectedPanel] = useState(panelColors[0])
  const [selectedSwitchConfig, setSelectedSwitchConfig] = useState(switchConfigurations[1]) // Default to 4M

  return (
    <section id="customization" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Customization Options</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Personalize your SPARSH switches with a wide range of frame and panel colors to match your interior design
            perfectly.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Number of Switches</CardTitle>
              </CardHeader>
              <CardContent>
                <Select
                  value={selectedSwitchConfig.name}
                  onValueChange={(value) => {
                    const config = switchConfigurations.find((c) => c.name === value)
                    if (config) setSelectedSwitchConfig(config)
                  }}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select switch count" />
                  </SelectTrigger>
                  <SelectContent>
                    {switchConfigurations.map((config) => (
                      <SelectItem key={config.name} value={config.name}>
                        {config.name} - {config.count} Switches
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="mt-4 text-sm text-muted-foreground">
                  Selected:{" "}
                  <span className="font-semibold">
                    {selectedSwitchConfig.name} ({selectedSwitchConfig.count} switches)
                  </span>
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Frame Colors</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-5 gap-4">
                  {frameColors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedFrame(color)}
                      className={`w-12 h-12 rounded-full border-2 transition-all ${
                        selectedFrame.name === color.name ? "border-primary scale-110" : "border-border hover:scale-105"
                      }`}
                      style={{ backgroundColor: color.color }}
                      title={color.name}
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  Selected: <span className="font-semibold">{selectedFrame.name}</span>
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Panel Colors</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-5 gap-4">
                  {panelColors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedPanel(color)}
                      className={`w-12 h-12 rounded-full border-2 transition-all ${
                        selectedPanel.name === color.name ? "border-primary scale-110" : "border-border hover:scale-105"
                      }`}
                      style={{ backgroundColor: color.color }}
                      title={color.name}
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  Selected: <span className="font-semibold">{selectedPanel.name}</span>
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <div
                className={`${selectedSwitchConfig.width} ${selectedSwitchConfig.height} rounded-2xl shadow-2xl border-8 transition-all duration-500`}
                style={{ borderColor: selectedFrame.hex }}
              >
                <div
                  className="w-full h-full rounded-xl p-4 transition-all duration-500"
                  style={{ backgroundColor: selectedPanel.hex }}
                >
                  <div className={`grid ${selectedSwitchConfig.layout} gap-2 h-full`}>
                    {Array.from({ length: selectedSwitchConfig.count }).map((_, index) => (
                      <div
                        key={index}
                        className="bg-white/20 rounded-lg flex items-center justify-center transition-all duration-300 hover:bg-white/30"
                      >
                        <div className="w-4 h-4 bg-white/40 rounded-full"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-background px-3 py-1 rounded-full border text-sm font-medium">
                {selectedSwitchConfig.name}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
