import { CheckCircle, Book, Users } from "lucide-react";

export default function CME() {
  const highlights = [
    { number: "7-8", title: "CME Sessions", description: "Attended medical education programs" },
    { number: "3", title: "Organized Events", description: "Part of organizing committee" }
  ];

  return (
    <section id="cme" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-text-primary mb-4">Professional Development</h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Committed to continuous learning through medical education conferences and professional development
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold text-blue-primary mb-6">Professional Development</h3>
            <p className="text-text-secondary leading-relaxed mb-6">
              Participated in medical education conferences to stay current with healthcare advancements. 
              Served on organizing committees for 3 conferences, gaining valuable experience in event management 
              and medical education coordination while building professional networks.
            </p>

            <div className="space-y-4">
              <div className="flex items-start">
                <CheckCircle className="w-6 h-6 text-blue-primary mt-1 mr-4 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-text-primary">Conference Attendance</h4>
                  <p className="text-text-secondary text-sm">Attended 7-8 medical education conferences</p>
                </div>
              </div>
              <div className="flex items-start">
                <Book className="w-6 h-6 text-violet-primary mt-1 mr-4 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-text-primary">Continuous Learning</h4>
                  <p className="text-text-secondary text-sm">Committed to lifelong learning and professional growth</p>
                </div>
              </div>
              <div className="flex items-start">
                <Users className="w-6 h-6 text-blue-primary mt-1 mr-4 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-text-primary">Event Organization</h4>
                  <p className="text-text-secondary text-sm">Organizing committee member for 3 conferences</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-dark-bg rounded-lg p-8 border border-dark-border">
            <h4 className="text-xl font-semibold text-violet-primary mb-6">CME Involvement Highlights</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-dark-card rounded-lg p-4 border border-dark-border">
                <h5 className="font-semibold text-blue-primary mb-2">Conference Planning</h5>
                <p className="text-text-secondary text-sm">Active member of planning and organizing committees for various CME conferences throughout medical education</p>
              </div>
              <div className="bg-dark-card rounded-lg p-4 border border-dark-border">
                <h5 className="font-semibold text-violet-primary mb-2">Professional Networking</h5>
                <p className="text-text-secondary text-sm">Built connections with medical professionals and stayed updated with latest healthcare advancements</p>
              </div>
            </div>
          </div>
        </div>

        {/* Conference Highlights */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-text-primary text-center mb-8">Professional Development Summary</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {highlights.map((highlight, index) => (
              <div key={index} className="bg-dark-bg rounded-lg p-6 border border-dark-border text-center">
                <div className="text-3xl font-bold text-blue-primary mb-2">{highlight.number}</div>
                <div className="text-text-primary font-semibold mb-1">{highlight.title}</div>
                <div className="text-text-secondary text-sm">{highlight.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
