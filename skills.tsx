import { Lightbulb, Users, Zap } from "lucide-react";

export default function Skills() {
  const medicalSkills = [
    { name: "Clinical Examination", level: 90, proficiency: "Expert" },
    { name: "Diagnosis & Investigation Interpretation", level: 85, proficiency: "Advanced" },
    { name: "Arterial Blood Gas Collection & Interpretation", level: 80, proficiency: "Proficient" },
    { name: "Basic Radiological Skills", level: 75, proficiency: "Proficient" },
    { name: "E-FAST (Emergency Focused Assessment)", level: 70, proficiency: "Intermediate" },
    { name: "Catheterization Procedures", level: 80, proficiency: "Proficient" },
    { name: "Surgical Skills (Excision, Incision & Drainage)", level: 75, proficiency: "Proficient" },
    { name: "Basic Emergency Skills", level: 85, proficiency: "Advanced" },
    { name: "Basic OBG Skills", level: 70, proficiency: "Intermediate" },
    { name: "Medical Documentation", level: 85, proficiency: "Advanced" }
  ];

  const sportsAndSoftSkills = [
    { name: "Cricket (Team Captain)", level: 95, proficiency: "Expert" },
    { name: "Basketball", level: 85, proficiency: "Advanced" },
    { name: "Volleyball", level: 85, proficiency: "Advanced" },
    { name: "Dancing", level: 75, proficiency: "Proficient" },
    { name: "Team Leadership", level: 90, proficiency: "Expert" },
    { name: "Event Organization", level: 85, proficiency: "Advanced" },
    { name: "Communication Skills", level: 90, proficiency: "Expert" }
  ];

  const coreStrengths = [
    {
      icon: <Lightbulb className="w-12 h-12 text-blue-primary mx-auto mb-4" />,
      title: "Sincerity",
      description: "My greatest strength - complete dedication to everything I do"
    },
    {
      icon: <Users className="w-12 h-12 text-violet-primary mx-auto mb-4" />,
      title: "Leadership",
      description: "Proven track record in medical college and sports teams"
    },
    {
      icon: <Zap className="w-12 h-12 text-blue-primary mx-auto mb-4" />,
      title: "Commitment",
      description: "100% dedication to clinical, academic, and sports activities"
    }
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-text-primary mb-4">Skills & Strengths</h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Clinical expertise and leadership skills developed through MBBS education, internship, and diverse experiences
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Medical Skills */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-blue-primary mb-6">Clinical & Medical Skills</h3>

            <div className="space-y-4">
              {medicalSkills.map((skill, index) => (
                <div
                  key={index}
                  className="bg-dark-card rounded-lg p-4 border border-dark-border hover:border-orange-primary transition-colors duration-300"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-text-primary">{skill.name}</span>
                    <span className="text-blue-primary text-sm">{skill.proficiency}</span>
                  </div>
                  <div className="w-full bg-dark-border rounded-full h-2">
                    <div
                      className="bg-orange-primary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership & Soft Skills */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-violet-primary mb-6">Sports & Soft Skills</h3>

            <div className="space-y-4">
              {sportsAndSoftSkills.map((skill, index) => (
                <div
                  key={index}
                  className="bg-dark-card rounded-lg p-4 border border-dark-border hover:border-orange-primary transition-colors duration-300"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-text-primary">{skill.name}</span>
                    <span className="text-blue-primary text-sm">{skill.proficiency}</span>
                  </div>
                  <div className="w-full bg-dark-border rounded-full h-2">
                    <div
                      className="bg-orange-primary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Core Strengths */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-text-primary text-center mb-8">Core Strengths</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {coreStrengths.map((strength, index) => (
              <div key={index} className="text-center bg-dark-card rounded-lg p-6 border border-dark-border">
                {strength.icon}
                <h4 className="text-lg font-semibold text-text-primary mb-2">{strength.title}</h4>
                <p className="text-text-secondary text-sm">{strength.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
