import React from "react";

export default function Career() {
  return (
    <>
      {/* herro section */}

      <section className="bg-soft-gold  md:py-20 py-10">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="sec-title">
              Join the Team Creating Flavourful Impact.
            </h1>
            <p className="sec-details pt-10">
              At Saksham, we’re more than a company—we’re crafting India’s first
              Gourmet Food & Beverage platform where you can dream bigger,
              innovate freely, grow as a team, and be the true recipe behind our
              success.
            </p>
          </div>
          <div className="mt-8 flex justify-center">
            <a href="" className="site_btn border-2 hover:border-btn ">
              Search Open Role
            </a>
          </div>
        </div>
      </section>

      {/* career section */}

      <section className="bg-soft-gold  py-10">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-secondary tracking-wide">
            Wherever You Are In Your Career
          </h2>
          <div className="grid lg:grid-cols-12 gap-8 items-start pt-15 md:pt-10">
            <div className="lg:col-span-7">
              <ul className="mt-10 space-y-4">
                <li className="text-lg md:text-lg 4xl:!text-22 font-medium text-black">
                  Early Career Professionals
                </li>
                <li className="text-lg md:text-lg 4xl:!text-22 text-light-dark font-medium">
                  Experienced Professionals
                </li>
                <li className="text-lg md:text-lg 4xl:!text-22 text-light-dark font-medium">
                  Executive Leaders
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              <p className="text-black text-sm md:text-base  4xl:!text-lg leading-relaxed">
                At Shaksham, we believe young talent is the foundation of
                tomorrow. Bring your curiosity, skills, and fresh
                perspective—we’ll guide you with mentorship, learning
                opportunities, and real-world projects to shape you into future
                leaders.
              </p>

              <div className="mt-6 w-full">
                <img
                  src="/assets/images/career_about.jpg"
                  alt="People collaborating over coffee and laptops"
                  width={900}
                  height={600}
                  className="object-cover w-full h-[220px] sm:h-[260px] md:h-[320px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7efe5] py-16 md:py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-secondary tracking-wide">
              Emotional & Mental
            </h2>

            <p className="mt-4 text-lg md:text-lg 4xl:!text-22 font-medium text-black">
              We care for your well-being with continuous support for mental
              health, balance, and overall wellness.
            </p>
          </div>

          {/* Blocks */}
          <div className="mt-12 space-y-12">
            {/* Block 1 (image left, text right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5  ">
                <div className="flex flex-col gap-10">
                  <div>
                    <img
                      src="/assets/images/shakshaym-career.jpg"
                      alt="Community"
                      className="object-cover w-full h-150"
                    />
                  </div>
                  <div>
                    <h3 className="mt-3 text-xl md:text-2xl font-semibold text-black">
                      Connected
                    </h3>
                    <p className="mt-3 text-light-dark text-lg md:text-xl leading-relaxed">
                      We believe in building genuine bonds—fostering trust,
                      teamwork, and a sense of belonging for everyone at
                      Shaksham.
                    </p>

                    <div className="mt-6">
                      <a
                        href="#"
                        className="inline-flex items-center gap-2 rounded-md border border-btn bg-off-white hover:shadow-md  px-6 py-4 text-sm md:text-base 4xl:!text-xl font-medium text-btn transition"
                        aria-label="Learn more about Shaksham"
                      >
                        <span className="leading-none">Learn more</span>

                        <svg
                          aria-hidden="true"
                          className="w-4 h-4 flex-shrink-0"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.8"
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 ">
                <div className="flex flex-col gap-50">
                  <div className="flex flex-col gap-10">
                    <div>
                      <img
                        src="/assets/images/shakshaym-career.jpg"
                        alt="Community"
                        className="object-cover w-full h-70"
                      />
                    </div>
                    <div>
                      <h3 className="mt-3 text-xl md:text-2xl font-medium text-black">
                        Join a Supportive Team
                      </h3>
                      <p className="mt-3 text-light-dark text-lg md:text-xl leading-relaxed">
                        Our collaborative environment ensures everyone has a
                        voice and space to grow. We celebrate diverse
                        perspectives and encourage continuous learning.
                      </p>

                      <div className="mt-6">
                        <a
                          href="#"
                          className="inline-flex items-center gap-2 rounded-md border border-btn bg-off-white hover:shadow-md  px-6 py-4 text-sm md:text-base 4xl:!text-xl font-medium text-btn transition"
                          aria-label="Learn more about Shaksham"
                        >
                          <span className="leading-none">Learn more</span>

                          <svg
                            aria-hidden="true"
                            className="w-4 h-4 flex-shrink-0"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.8"
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-col gap-10">
                      <div>
                        <img
                          src="/assets/images/shakshaym-career.jpg"
                          alt="Community"
                          className="object-cover w-full h-70"
                        />
                      </div>
                      <div className="">
                        <h3 className="mt-3 text-xl md:text-2xl font-medium text-black">
                          Physical
                        </h3>
                        <p className="mt-3 text-light-dark text-lg md:text-xl leading-relaxed">
                          We promote a healthy lifestyle with initiatives that
                          nurture your strength, energy, and overall physical
                          well-being.
                        </p>

                        <div className="mt-6">
                          <a
                            href="#"
                            className="inline-flex items-center gap-2 rounded-md border border-btn bg-off-white hover:shadow-md  px-6 py-4 text-sm md:text-base 4xl:!text-xl font-medium text-btn transition"
                            aria-label="Learn more about Shaksham"
                          >
                            <span className="leading-none">Learn more</span>

                            <svg
                              aria-hidden="true"
                              className="w-4 h-4 flex-shrink-0"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1.8"
                                d="M9 5l7 7-7 7"
                              />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Block 2 (image left, text right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5  ">
                <div className="flex flex-col gap-10">
                  <div>
                    <img
                      src="/assets/images/purposful.jpg"
                      alt="Community"
                      className="object-cover w-full h-150"
                    />
                  </div>
                  <div>
                    <h3 className="mt-3 text-xl md:text-2xl font-semibold text-black">
                      Purposeful
                    </h3>
                    <p className="mt-3 text-light-dark text-lg md:text-xl leading-relaxed">
                      At Saksham, we align every role with a greater
                      purpose—empowering our people, customers, and communities
                      to grow together.
                    </p>

                    <div className="mt-6">
                      <a
                        href="#"
                        className="inline-flex items-center gap-2 rounded-md border border-btn bg-off-white hover:shadow-md  px-6 py-4 text-sm md:text-base 4xl:!text-xl font-medium text-btn transition"
                        aria-label="Learn more about Shaksham"
                      >
                        <span className="leading-none">
                          See what we believe
                        </span>

                        <svg
                          aria-hidden="true"
                          className="w-4 h-4 flex-shrink-0"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.8"
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 ">
                <div className="flex flex-col gap-50">
                  <div className="flex flex-col gap-10">
                    <div>
                      <img
                        src="/assets/images/employee.jpg"
                        alt="Community"
                        className="object-cover w-full h-70"
                      />
                    </div>
                    <div>
                      <h3 className="mt-3 text-xl md:text-2xl font-medium text-black">
                        Financial
                      </h3>
                      <p className="mt-3 text-light-dark text-lg md:text-xl leading-relaxed">
                        At Saksham, we value your contributions by offering
                        competitive rewards and benefits designed to support
                        your goals and lifestyle.
                      </p>

                      <div className="mt-6">
                        <a
                          href="#"
                          className="inline-flex items-center gap-2 rounded-md border border-btn bg-off-white hover:shadow-md  px-6 py-4 text-sm md:text-base 4xl:!text-xl font-medium text-btn transition"
                          aria-label="Learn more about Shaksham"
                        >
                          <span className="leading-none">Explore learning & development</span>

                          <svg
                            aria-hidden="true"
                            className="w-4 h-4 flex-shrink-0"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.8"
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-col gap-10">
                      <div>
                        <img
                          src="/assets/images/financial.jpg"
                          alt="Community"
                          className="object-cover w-full h-70"
                        />
                      </div>
                      <div className="">
                        <h3 className="mt-3 text-xl md:text-2xl font-medium text-black">
                      Financial
                        </h3>
                        <p className="mt-3 text-light-dark text-lg md:text-xl leading-relaxed">
                          We promote a healthy lifestyle with initiatives that
                          nurture your strength, energy, and overall physical
                          well-being.
                        </p>

                        <div className="mt-6">
                          <a
                            href="#"
                            className="inline-flex items-center gap-2 rounded-md border border-btn bg-off-white hover:shadow-md  px-6 py-4 text-sm md:text-base 4xl:!text-xl font-medium text-btn transition"
                            aria-label="Learn more about Shaksham"
                          >
                            <span className="leading-none">See benefits</span>

                            <svg
                              aria-hidden="true"
                              className="w-4 h-4 flex-shrink-0"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1.8"
                                d="M9 5l7 7-7 7"
                              />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
