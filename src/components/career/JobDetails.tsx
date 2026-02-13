"use client";

import { ArrowDownLeft, ArrowLeft, ArrowRight, Upload } from "lucide-react";
import { useState } from "react";

type JobType = {
  id: number;
  title: string;
  department: string;
  location: string;
  purpose?: string;
  responsibilities?: string[];
  kpis?: string[];
  skills?: string[];
  profile?: string[];
};

export default function CareersPage() {
  const [selectedJob, setSelectedJob] = useState<JobType | null>(null);
  const [openForm, setOpenForm] = useState(false);
  const [fileName, setFileName] = useState("");

  const jobs: JobType[] = [
    {
      id: 1,
      title: "Business Development Executive",
      department: "Beverage Portfolio",
      location: "Kolkata",

      purpose:
        "Manage the company’s beverage portfolio to drive growth, increase profitability, meet consumer needs, and enhance market position by optimizing product performance and adapting to market trends.",

      responsibilities: [
        "Conduct tasting sessions with HORECA outlets – hotels, bars, cafes, restaurants.",
        "Create innovative alcoholic & non-alcoholic recipes.",
        "Conduct masterclasses with hotels, bar schools & hotel management colleges.",
        "Build strong connections with local bartending community.",
        "Meet monthly tasting session targets.",
        "Promote brands on social media platforms.",
        "Influence clients through presentations to push secondary sales.",
        "Support new outlet openings as per business needs.",
        "Introduce & list new products with customers.",
        "Achieve brand-wise assigned sales targets.",
        "Maintain strong customer & distributor relationships.",
        "Submit beverage sales reports to reporting manager.",
      ],

      kpis: [
        "Achievement of beverage targets brand-wise",
        "Outlets management",
        "Distributor management",
        "Reports & MIS",
      ],

      skills: [
        "Good mixology/bartending skills",
        "Innovative mindset",
        "Goal-oriented personality",
        "Updated with global & Indian beverage trends",
        "High energy, positive attitude",
        "Quick learner & adaptable",
      ],

      profile: [
        "Hotel Management Degree",
        "3–4 years experience in mixology/bartending",
        "Strong knowledge of hotels, bars & restaurants",
        "Experience working with star hotels/bars",
        "Must own 2/4 wheeler",
        "Must have Android phone",
      ],
    },

    {
      id: 2,
      title: "Area Sales Executive",
      department: "Beverage Division",
      location: "West Bengal",
      purpose:
        "Drive territory sales growth by expanding outlet coverage, managing distributors, and achieving monthly revenue targets.",
      responsibilities: [
        "Develop assigned territory",
        "Expand retail & HORECA coverage",
        "Achieve monthly & quarterly targets",
        "Maintain distributor coordination",
      ],
      kpis: [
        "Sales target achievement",
        "Market expansion",
        "Distributor performance",
      ],
      skills: [
        "Strong communication skills",
        "Target-driven",
        "Market knowledge",
      ],
      profile: [
        "Graduate degree",
        "2+ years sales experience",
        "Own vehicle preferred",
      ],
    },
  ];

  return (
    <section
      className="relative py-10 md:py-20 bg-cover bg-center"
      style={{
        backgroundImage: "url('/assets/images/world-map.jpg')",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Overlay Layer */}
      <div className="absolute inset-0 bg-black/80 "></div>
      <div className="container  relative z-10">
        <div className=" text-center  max-w-2xl 4xl:max-w-4xl  mx-auto pb-8 md:pb-12 ">
          <h2 className="sec-title text-white!">Join Saksham</h2>
          <p className="sec-details text-white!">
            Build your future with Saksham-"Where Innovation meets Opportunity"
          </p>
          <p className="text-xl md:text-3xl 4xl:text-4xl! font-extrabold text-white!">
            {" "}
            Open Positions
          </p>
        </div>

        {/* JOB LIST */}
        {!selectedJob && (
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition"
              >
                <h2 className="text-xl md:text-xl 4xl:text-2xl! font-semibold mb-2">
                  {job.title}
                </h2>
                <div className="text-primary text-base md:text-lg 4xl:text-xl! pb-5">
                  <p className="">{job.department}</p>
                  <p className="">{job.location}</p>
                </div>

                <button
                  onClick={() => setSelectedJob(job)}
                  className="site_btn border-btn! border-2"
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        )}

        {/* JOB DETAILS */}
        {selectedJob && (
          <div className="bg-white p-4 md:p-6  shadow-xl space-y-8 max-w-4xl -auto mx-auto ">
            <button
              onClick={() => setSelectedJob(null)}
              className="text-sm md:text-base 4xl:text-xl! flex gap-1 text-btn cursor-pointer"
            >
              <ArrowLeft /> Back to Position
            </button>
            <div className=" h-[60vh] overflow-y-auto">
              <div>
                <h2 className="text-3xl font-bold mb-2">{selectedJob.title}</h2>
                <p className="text-primary">
                  {selectedJob.department} | {selectedJob.location}
                </p>
              </div>

              {/* Purpose */}
              {selectedJob.purpose && (
                <div>
                  <h3 className="text-xl md:text-xl 4xl:text-2xl! font-semibold my-3">
                    Purpose of the Role
                  </h3>
                  <p className="text-primary leading-relaxed">
                    {selectedJob.purpose}
                  </p>
                </div>
              )}

              {/* Responsibilities */}
              {selectedJob.responsibilities && (
                <div>
                  <h3 className="text-xl md:text-xl 4xl:text-2xl! font-semibold my-3">
                    Role Dimensions
                  </h3>
                  <ul className="list-disc pl-6 space-y-2 text-primary text-base md:text-lg 4xl:text-22!">
                    {selectedJob.responsibilities.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* KPIs */}
              {selectedJob.kpis && (
                <div>
                  <h3 className="text-xl md:text-xl 4xl:text-2xl! font-semibold my-3">
                    KPIs
                  </h3>
                  <ul className="list-disc pl-6 space-y-2 text-primary text-base md:text-lg 4xl:text-22!">
                    {selectedJob.kpis.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Skills */}
              {selectedJob.skills && (
                <div>
                  <h3 className="text-xl md:text-xl 4xl:text-2xl! font-semibold my-3">
                    Candidate Skills
                  </h3>
                  <ul className="list-disc pl-6 space-y-2 text-primary text-base md:text-lg 4xl:text-22!">
                    {selectedJob.skills.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Profile */}
              {selectedJob.profile && (
                <div>
                  <h3 className="text-xl md:text-xl 4xl:text-2xl! font-semibold my-3">
                    Candidate Profile
                  </h3>
                  <ul className="list-disc pl-6 space-y-2 text-primary text-base md:text-lg 4xl:text-22!">
                    {selectedJob.profile.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              <button
                onClick={() => setOpenForm(true)}
                className="site_btn border-2 border-btn mt-4 flex! gap-1 items-center"
              >
                Apply Now
                <ArrowRight />
              </button>
            </div>
          </div>
        )}

        {/* APPLY MODAL */}
        {openForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
            <div className="bg-white w-full max-w-lg p-8 rounded-2xl relative">
              <button
                onClick={() => setOpenForm(false)}
                className="absolute top-0  rounded-tr-2xl right-0 bg-red  w-8 h-8 text-white text-xl md:text-xl 4xl:text-2xl! cursor-pointer "
              >
                ✕
              </button>

              <h2 className="text-2xl font-semibold mb-6">
                Apply for {selectedJob?.title}
              </h2>

              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full border p-3 rounded-lg"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border p-3 rounded-lg"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full border p-3 rounded-lg"
                />
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Upload Resume
                  </label>

                  <label className="flex items-center justify-center gap-3 w-full border-2 border-dashed border rounded-lg p-6 cursor-pointer hover:border-primary transition">
                    <Upload size={20} className="" />

                    <span className="text-base font-medium">
                      {fileName ? fileName : "Click to upload your resume"}
                    </span>

                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          setFileName(e.target.files[0].name);
                        }
                      }}
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full site_btn border-btn border-2"
                >
                  Submit Application
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
