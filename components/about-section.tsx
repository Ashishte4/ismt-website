export default function AboutSection() {
  return (
    <div className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-foreground">About ISMT College Kathmandu</h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                International School of Management and Technology (ISMT) offers internationally recognized Bachelor
                Degrees like BBA, BCA, and an affordable route to a British Degree without compromising on the quality.
                Both BIT (Hons) and MBA of ISMT are taught following the first class Computing, Hospitality Management
                and Business for the first two years leading to the final year at the University of Sunderland, UK.
              </p>

              <p>
                If you have the interest, want to activate your career in the highly competitive world, are highly
                driven and want to reach beyond expectations, then ISMT can help you achieve all of these. You are
                cordially invited to explore ISMT's academic programmes and its enriching learning environment, and to
                discover your match with the dedicated team.
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src="/modern-college-building-with-students.png"
              alt="ISMT College Building"
              className="rounded-lg shadow-lg max-w-full h-auto"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
