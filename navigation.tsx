import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-dark-card border-b border-dark-border sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <button
              onClick={() => scrollToSection("home")}
              className="text-xl font-bold text-blue-primary hover:text-blue-light transition-colors duration-200"
            >
              Sidharth
            </button>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <button
                onClick={() => scrollToSection("home")}
                className="text-text-primary hover:text-blue-primary px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-text-secondary hover:text-blue-primary px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("education")}
                className="text-text-secondary hover:text-blue-primary px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Education
              </button>
              <button
                onClick={() => scrollToSection("leadership")}
                className="text-text-secondary hover:text-blue-primary px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Leadership
              </button>
              <button
                onClick={() => scrollToSection("skills")}
                className="text-text-secondary hover:text-blue-primary px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Skills
              </button>
              <button
                onClick={() => scrollToSection("future-plans")}
                className="text-text-secondary hover:text-blue-primary px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Future Plans
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-text-secondary hover:text-blue-primary px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Contact
              </button>
            </div>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-text-secondary hover:text-blue-primary focus:outline-none"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-dark-card border-t border-dark-border">
            <button
              onClick={() => scrollToSection("home")}
              className="text-text-primary hover:text-blue-primary block px-3 py-2 text-base font-medium w-full text-left transition-colors duration-200"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-text-secondary hover:text-blue-primary block px-3 py-2 text-base font-medium w-full text-left transition-colors duration-200"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("education")}
              className="text-text-secondary hover:text-blue-primary block px-3 py-2 text-base font-medium w-full text-left transition-colors duration-200"
            >
              Education
            </button>
            <button
              onClick={() => scrollToSection("leadership")}
              className="text-text-secondary hover:text-blue-primary block px-3 py-2 text-base font-medium w-full text-left transition-colors duration-200"
            >
              Leadership
            </button>
            <button
              onClick={() => scrollToSection("skills")}
              className="text-text-secondary hover:text-blue-primary block px-3 py-2 text-base font-medium w-full text-left transition-colors duration-200"
            >
              Skills
            </button>
            <button
              onClick={() => scrollToSection("future-plans")}
              className="text-text-secondary hover:text-blue-primary block px-3 py-2 text-base font-medium w-full text-left transition-colors duration-200"
            >
              Future Plans
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-text-secondary hover:text-blue-primary block px-3 py-2 text-base font-medium w-full text-left transition-colors duration-200"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
