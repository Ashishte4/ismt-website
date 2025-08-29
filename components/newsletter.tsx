import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Play } from "lucide-react"

export default function Newsletter() {
  return (
    <div className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <Card className="max-w-4xl mx-auto overflow-hidden">
          <CardContent className="p-0">
            <div className="grid md:grid-cols-2">
              <div className="relative">
                <img
                  src="/professional-man-in-suit-presenting.png"
                  alt="ISMT Representative"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button size="lg" className="rounded-full w-16 h-16 bg-white/90 hover:bg-white text-primary">
                    <Play className="w-6 h-6 ml-1" />
                  </Button>
                </div>
              </div>

              <div className="p-8 bg-primary text-primary-foreground">
                <h3 className="text-xl font-bold mb-2">Subscribe To ISMT's Newsletter</h3>
                <h2 className="text-2xl font-bold mb-6 text-balance">Don't Miss Out Any Notifications</h2>

                <div className="flex gap-2">
                  <Input placeholder="Enter Your Email" className="bg-white text-foreground flex-1" />
                  <Button className="bg-secondary hover:bg-secondary/90">SUBSCRIBE</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
