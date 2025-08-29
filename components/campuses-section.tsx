import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function CampusesSection() {
  const campuses = [
    {
      name: "ISMT College Pokhara",
      link: "View Details",
    },
    {
      name: "ISMT College Chitwan",
      link: "View Details",
    },
    {
      name: "ISMT College Birtamode",
      link: "View Details",
    },
    {
      name: "ISMT College Butwal",
      link: "View Details",
    },
  ]

  return (
    <div className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Other Campuses of ISMT</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {campuses.map((campus, index) => (
            <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-4 text-card-foreground">{campus.name}</h3>
                <Button variant="link" className="text-primary p-0">
                  {campus.link}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
