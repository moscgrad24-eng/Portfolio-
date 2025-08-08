import { Building2, Book } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-text-primary mb-4">Education</h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Building a strong foundation through quality medical and academic education
          </p>
        </div>

        <div className="space-y-12">
          {/* Medical College Education */}
          <div className="bg-dark-card rounded-lg p-8 border border-dark-border hover:border-blue-primary transition-colors duration-300">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
              <div className="flex items-center mb-4 md:mb-0">
                <Building2 className="w-12 h-12 text-blue-primary mr-4" />
                <div>
                  <h3 className="text-2xl font-bold text-text-primary">MALANKARA ORTHODOX SYRIYAN CHURCH MEDICAL COLLEGE</h3>
                  <p className="text-blue-primary font-semibold">MBBS - Bachelor of Medicine and Bachelor of Surgery</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-text-secondary">2018 - 2023</p>
              </div>
            </div>
            <p className="text-text-secondary leading-relaxed mb-4">
              Completed comprehensive medical education with excellence, earning appreciation from seniors and professors. 
              Served as Class Representative for 2 years and General Secretary of the College Union (2021-22). 
              Successfully completed one-year internship following graduation.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-dark-bg rounded-lg p-4 text-center border border-dark-border">
                <div className="text-lg font-semibold text-violet-primary mb-2">Academic Excellence</div>
                <p className="text-sm text-text-secondary">Graduated with distinction and professor appreciation</p>
              </div>
              <div className="bg-dark-bg rounded-lg p-4 text-center border border-dark-border">
                <div className="text-lg font-semibold text-blue-primary mb-2">Leadership Roles</div>
                <p className="text-sm text-text-secondary">Class Representative & General Secretary</p>
              </div>
              <div className="bg-dark-bg rounded-lg p-4 text-center border border-dark-border">
                <div className="text-lg font-semibold text-violet-primary mb-2">Clinical Training</div>
                <p className="text-sm text-text-secondary">Completed internship with practical expertise</p>
              </div>
            </div>
          </div>

          {/* Previous Education */}
          <div className="bg-dark-card rounded-lg p-8 border border-dark-border hover:border-violet-primary transition-colors duration-300">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
              <div className="flex items-center mb-4 md:mb-0">
                <Book className="w-12 h-12 text-violet-primary mr-4" />
                <div>
                  <h3 className="text-2xl font-bold text-text-primary">Kendriya Vidhyalaya No. 1 Naval Base</h3>
                  <p className="text-violet-primary font-semibold">Higher Secondary Education (10+2)</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-text-secondary">Completed 2017</p>
              </div>
            </div>
            <p className="text-text-secondary leading-relaxed mb-4">
              Completed higher secondary education from Kendriya Vidhyalaya No. 1 Naval Base, Kochi. 
              Early leadership roles included serving as Can Captain and House Captain, laying the foundation 
              for future leadership achievements in medical college.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="bg-blue-primary bg-opacity-20 text-blue-primary px-3 py-1 rounded-full text-sm">
                Academic Foundation
              </span>
              <span className="bg-violet-primary bg-opacity-20 text-violet-primary px-3 py-1 rounded-full text-sm">
                Early Leadership
              </span>
              <span className="bg-blue-primary bg-opacity-20 text-blue-primary px-3 py-1 rounded-full text-sm">
                Can Captain & House Captain
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
