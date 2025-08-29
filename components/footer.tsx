import { Facebook, Twitter, Youtube, Instagram } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About ISMT */}
          <div>
            <h3 className="font-bold text-lg mb-4">About ISMT</h3>
            <p className="text-sm text-primary-foreground/80 leading-relaxed mb-4">
              ISMT was established in 2011 and is affiliated to Tribhuvan University to deliver internationally
              recognized qualifications.
            </p>
            <div className="flex gap-2">
              <Facebook className="w-5 h-5 hover:text-primary-foreground/80 cursor-pointer" />
              <Twitter className="w-5 h-5 hover:text-primary-foreground/80 cursor-pointer" />
              <Youtube className="w-5 h-5 hover:text-primary-foreground/80 cursor-pointer" />
              <Instagram className="w-5 h-5 hover:text-primary-foreground/80 cursor-pointer" />
            </div>
          </div>

          {/* Courses */}
          <div>
            <h3 className="font-bold text-lg mb-4">Courses</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <a href="#" className="hover:text-primary-foreground">
                  Bachelor in Computer Engineering (BE)
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground">
                  BIT Hons Business Information Technology (BIT)
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground">
                  Bachelor in Business Administration (BBA)
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground">
                  Bachelor in Hotel Management (BHM)
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground">
                  Master in Business Administration (MBA)
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground">
                  MSc Computing Subject for Applicants
                </a>
              </li>
            </ul>
          </div>

          {/* Site Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Site Links</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <a href="#" className="hover:text-primary-foreground">
                  Student Handbook
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground">
                  Class Timetable
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground">
                  Application Form
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground">
                  Downloads
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground">
                  Success Stories
                </a>
              </li>
            </ul>
          </div>

          {/* Virtual Tour */}
          <div>
            <h3 className="font-bold text-lg mb-4">Virtual Tour Of ISMT College</h3>
            <div className="bg-white/10 rounded-lg p-4 text-center">
              <img src="/college-campus-virtual-tour-preview.png" alt="Virtual Tour" className="w-full rounded mb-3" />
              <p className="text-sm font-medium">ABOUT COLLEGE →</p>
            </div>
          </div>
        </div>

        {/* Campus Locations */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <h3 className="font-bold text-lg mb-6 text-center">Get In Touch</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <div>
              <h4 className="font-semibold mb-2">ISMT College Kathmandu</h4>
              <p className="text-primary-foreground/80">Tinkune, Kathmandu, Kathmandu</p>
              <p className="text-primary-foreground/80">info@ismt.edu.np</p>
              <p className="text-primary-foreground/80">+977-1-4112122 / 4112199</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">ISMT College Pokhara</h4>
              <p className="text-primary-foreground/80">Pokhara-10, Anamnagar Marg, Kaski</p>
              <p className="text-primary-foreground/80">pokhara@ismt.edu.np</p>
              <p className="text-primary-foreground/80">+977-61-461968 / 461636</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">ISMT College Chitwan</h4>
              <p className="text-primary-foreground/80">Bharatpur-12, Chitwan, Nepal</p>
              <p className="text-primary-foreground/80">chitwan@ismt.edu.np</p>
              <p className="text-primary-foreground/80">+977-56-534548</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">ISMT College Birtamode</h4>
              <p className="text-primary-foreground/80">Birtamode-5, Kachankawal, Jhapa</p>
              <p className="text-primary-foreground/80">birtamode@ismt.edu.np</p>
              <p className="text-primary-foreground/80">+977-23-540738 / 540739</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
