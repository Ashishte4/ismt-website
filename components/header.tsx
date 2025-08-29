import { Button } from "@/components/ui/button"
import { ChevronDown, Facebook, Twitter, Youtube, Instagram } from "lucide-react"

export default function Header() {
  return (
    <div className="bg-primary text-primary-foreground">
      {/* Top bar */}
      <div className="bg-primary/90 text-sm py-2">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span>Quick Contact - +977-1-4112122 - +977-9801000000</span>
            <span>info@ismt.edu.np</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <Facebook className="w-4 h-4" />
              <Twitter className="w-4 h-4" />
              <Youtube className="w-4 h-4" />
              <Instagram className="w-4 h-4" />
            </div>
            <Button variant="destructive" size="sm">
              APPLY NOW
            </Button>
            <span>Downloads</span>
            <span>Work with us</span>
            <span>Blogs</span>
            <span>News</span>
            <span>News & Events</span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="bg-primary py-4">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="bg-white p-2 rounded">
              <span className="text-primary font-bold text-xl">ISMT</span>
            </div>
            <div className="bg-white p-2 rounded">
              <span className="text-primary text-sm">ISMT College</span>
            </div>
          </div>

          <nav className="flex items-center gap-8">
            <a href="#" className="hover:text-primary-foreground/80">
              Home
            </a>
            <div className="flex items-center gap-1">
              <a href="#" className="hover:text-primary-foreground/80">
                About Us
              </a>
              <ChevronDown className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-1">
              <a href="#" className="hover:text-primary-foreground/80">
                Courses
              </a>
              <ChevronDown className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-1">
              <a href="#" className="hover:text-primary-foreground/80">
                Partnerships
              </a>
              <ChevronDown className="w-4 h-4" />
            </div>
            <a href="#" className="text-accent hover:text-accent/80">
              Our Campuses
            </a>
            <div className="flex items-center gap-1">
              <a href="#" className="hover:text-primary-foreground/80">
                Admissions
              </a>
              <ChevronDown className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-1">
              <a href="#" className="hover:text-primary-foreground/80">
                Students
              </a>
              <ChevronDown className="w-4 h-4" />
            </div>
            <a href="#" className="hover:text-primary-foreground/80">
              Gallery
            </a>
            <a href="#" className="hover:text-primary-foreground/80">
              Contact Us
            </a>
          </nav>
        </div>
      </div>
    </div>
  )
}
