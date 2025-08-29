export default function HeroSection() {
  return (
    <div className="relative bg-primary text-primary-foreground py-20">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: "url('/modern-college-building-exterior.png')",
        }}
      />
      <div className="relative container mx-auto px-4 text-center">
        <nav className="text-sm mb-8 flex justify-center items-center gap-2">
          <a href="#" className="hover:text-primary-foreground/80">
            Home
          </a>
          <span>→</span>
          <a href="#" className="hover:text-primary-foreground/80">
            ISMT Campuses
          </a>
          <span>→</span>
          <span className="text-accent">ISMT College Kathmandu</span>
        </nav>

        <h1 className="text-5xl font-bold mb-4 text-balance">ISMT College Kathmandu</h1>
      </div>
    </div>
  )
}
