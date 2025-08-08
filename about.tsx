import { CheckCircle, Users, Heart } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-text-primary mb-4">About Me</h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Passionate about medical education and committed to making a meaningful impact in healthcare
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold text-blue-primary mb-6">My Greatest Strength: Sincerity</h3>
            <p className="text-text-secondary leading-relaxed mb-6">
              My biggest strength is my sincerity toward everything I do. As a medical professional, I am deeply committed to excellence 
              in both clinical practice and service to the community. This dedication has earned me appreciation from seniors 
              and professors throughout my medical education.
            </p>
            <p className="text-text-secondary leading-relaxed mb-6">
              Through my roles in student leadership, sports captaincy, and volunteer work, I've developed strong organizational skills, 
              team leadership abilities, and a genuine commitment to making a positive impact in healthcare and community service.
            </p>
            <p className="text-text-secondary leading-relaxed mb-8">
              Looking ahead, I am focused on pursuing postgraduate studies in the surgical field, with a particular interest in radiology. 
              My goal is to combine my clinical expertise with advanced surgical and imaging skills to provide comprehensive patient care.
            </p>

            <div className="space-y-4">
              <div className="flex items-start">
                <CheckCircle className="w-6 h-6 text-blue-primary mt-1 mr-4 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-text-primary">Clinical Excellence</h4>
                  <p className="text-text-secondary text-sm">Completed MBBS and internship with distinction</p>
                </div>
              </div>
              <div className="flex items-start">
                <Users className="w-6 h-6 text-violet-primary mt-1 mr-4 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-text-primary">Sports Leadership</h4>
                  <p className="text-text-secondary text-sm">Cricket team captain, basketball & volleyball player</p>
                </div>
              </div>
              <div className="flex items-start">
                <Heart className="w-6 h-6 text-violet-primary mt-1 mr-4 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-text-primary">Community Volunteer</h4>
                  <p className="text-text-secondary text-sm">COVID-19 response with IMA Kochi, flood rehabilitation</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-dark-card rounded-lg p-8 border border-dark-border">
            <h4 className="text-xl font-semibold text-blue-primary mb-4">Professional Journey</h4>
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-violet-primary rounded-full mr-4"></div>
                <p className="text-text-secondary">MBBS Graduate from MOSC Medical College (2018-2023)</p>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-primary rounded-full mr-4"></div>
                <p className="text-text-secondary">Completed one-year internship with clinical excellence</p>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-violet-primary rounded-full mr-4"></div>
                <p className="text-text-secondary">Active volunteer in community health initiatives</p>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-primary rounded-full mr-4"></div>
                <p className="text-text-secondary">Sports leader and team captain with diverse interests</p>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-violet-primary rounded-full mr-4"></div>
                <p className="text-text-secondary">Future plans: Postgraduate studies in surgery and radiology</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
