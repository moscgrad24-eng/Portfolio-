import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark-card border-t border-dark-border py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-blue-primary mb-4">Sidharth Sajeev</h3>
          <p className="text-text-secondary mb-6">MBBS Graduate | Medical Professional | Sports Leader</p>
          <div className="flex justify-center mb-8">
            <a
              href="mailto:sidharthsajeevkk@gmail.com"
              className="text-text-secondary hover:text-blue-primary transition-colors duration-200"
              aria-label="Email Contact"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>
          <div className="border-t border-dark-border pt-8">
            <p className="text-text-secondary text-sm">
              &copy; 2024 Sidharth Sajeev. All rights reserved. | Committed to excellence in medical practice and community service.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
