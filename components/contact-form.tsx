import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"

export default function ContactForm() {
  return (
    <div className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <p className="text-primary font-medium mb-2">Write To ISMT College Kathmandu</p>
          <h2 className="text-3xl font-bold text-foreground text-balance">Have Any Questions! Say Hello</h2>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-8">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Input placeholder="Full Name" className="bg-background" />
                </div>
                <div>
                  <Input placeholder="Email Address" type="email" className="bg-background" />
                </div>
              </div>

              <div>
                <Input placeholder="Message/Mobile Number" className="bg-background" />
              </div>

              <div>
                <Textarea placeholder="Write Message" rows={4} className="bg-background resize-none" />
              </div>

              <div className="flex items-center gap-2">
                <input type="checkbox" id="robot" className="rounded" />
                <label htmlFor="robot" className="text-sm text-muted-foreground">
                  I'm not a robot
                </label>
              </div>

              <Button className="w-full bg-accent hover:bg-accent/90">SEND MESSAGE →</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
