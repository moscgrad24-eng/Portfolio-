import { Users, Award, Shield, UserCheck, Calendar, Heart } from "lucide-react";

export default function Leadership() {
  const leadershipRoles = [
    {
      title: "General Secretary",
      subtitle: "College Union (2021-22)",
      icon: <Users className="w-12 h-12 text-blue-primary mx-auto mb-3" />,
      description: "Led student government initiatives, coordinated events, and served as a liaison between students and administration. Organized academic and extracurricular activities while representing student interests."
    },
    {
      title: "Class Representative",
      subtitle: "2 Years of Service",
      icon: <Award className="w-12 h-12 text-violet-primary mx-auto mb-3" />,
      description: "Represented class interests in academic meetings for two consecutive years, facilitated communication between peers and faculty, and organized study groups and academic support initiatives."
    },
    {
      title: "House Surgeon Representative",
      subtitle: "Medical College Leadership",
      icon: <UserCheck className="w-12 h-12 text-blue-primary mx-auto mb-3" />,
      description: "Served as representative for house surgeons, advocating for intern welfare and facilitating communication between administration and medical interns during clinical training."
    },
    {
      title: "Cricket Team Captain",
      subtitle: "Sports Leadership",
      icon: <Shield className="w-12 h-12 text-violet-primary mx-auto mb-3" />,
      description: "Led the college cricket team, developed team strategies, motivated players, and managed team dynamics. Demonstrated leadership both on and off the field."
    },
    {
      title: "CME Conference Organizer",
      subtitle: "Medical Education",
      icon: <Calendar className="w-12 h-12 text-blue-primary mx-auto mb-3" />,
      description: "Part of planning and organizing committee for various Continuing Medical Education conferences throughout medical education, coordinating logistics and ensuring successful events."
    },
    {
      title: "Community Volunteer",
      subtitle: "COVID-19 & Flood Relief",
      icon: <Heart className="w-12 h-12 text-violet-primary mx-auto mb-3" />,
      description: "Volunteered for COVID-19 response with IMA Kochi and participated in 2018 post-flood rehabilitation efforts, providing essential healthcare and community support services."
    }
  ];

  return (
    <section id="leadership" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-text-primary mb-4">Leadership Experience</h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Developing leadership skills through diverse roles and responsibilities
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {leadershipRoles.map((role, index) => (
            <div
              key={index}
              className="bg-dark-bg rounded-lg p-6 border border-dark-border hover:border-blue-primary transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="text-center mb-4">
                {role.icon}
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-2 text-center">{role.title}</h3>
              <p className="text-text-secondary text-center mb-4">{role.subtitle}</p>
              <p className="text-sm text-text-secondary leading-relaxed">{role.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
