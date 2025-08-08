import { Target, Stethoscope, BookOpen, Users2 } from "lucide-react";

export default function FuturePlans() {
  const goals = [
    {
      icon: <Target className="w-8 h-8 text-blue-primary mb-4" />,
      title: "Postgraduate Studies",
      description: "Pursuing specialization in surgical field to advance clinical expertise and surgical skills",
      timeline: "Next 1-2 years"
    },
    {
      icon: <Stethoscope className="w-8 h-8 text-violet-primary mb-4" />,
      title: "Radiology Interest",
      description: "Developing expertise in medical imaging and diagnostic radiology for comprehensive patient care",
      timeline: "Long-term goal"
    },
    {
      icon: <BookOpen className="w-8 h-8 text-blue-primary mb-4" />,
      title: "Continuous Learning",
      description: "Staying updated with latest medical advances, research, and evidence-based practices",
      timeline: "Ongoing"
    },
    {
      icon: <Users2 className="w-8 h-8 text-violet-primary mb-4" />,
      title: "Healthcare Leadership",
      description: "Contributing to healthcare system improvement through leadership and community service",
      timeline: "Career-long commitment"
    }
  ];

  return (
    <section id="future-plans" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-text-primary mb-4">Future Aspirations</h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Career goals focused on surgical specialization and comprehensive patient care
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {goals.map((goal, index) => (
            <div
              key={index}
              className="bg-dark-card rounded-lg p-8 border border-dark-border hover:border-blue-primary transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="text-center mb-6">
                {goal.icon}
                <h3 className="text-xl font-bold text-text-primary mb-2">{goal.title}</h3>
                <p className="text-blue-primary text-sm font-semibold">{goal.timeline}</p>
              </div>
              <p className="text-text-secondary leading-relaxed text-center">{goal.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-dark-card rounded-lg p-8 border border-dark-border">
          <h3 className="text-2xl font-semibold text-blue-primary text-center mb-6">Professional Vision</h3>
          <p className="text-text-secondary leading-relaxed text-center max-w-4xl mx-auto">
            To become a skilled surgical specialist with expertise in radiology, combining clinical excellence 
            with compassionate patient care. My goal is to contribute meaningfully to the medical field through 
            advanced surgical techniques, accurate diagnostic imaging, and continued commitment to community healthcare.
          </p>
        </div>
      </div>
    </section>
  );
}