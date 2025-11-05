import JoinSaksham from "@/components/career/JoinSaksham";
import BelongStats from "@/components/shared/BelongState";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Career() {
  return (
    <>
      {/* herro section */}

      <section className="bg-soft-gold py-10 md:py-20 ">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="sec-title">
              Join the Team Creating Flavourful Impact.
            </h1>
            <p className="sec-details pt-4 md:pt-10">
              At Saksham, we’re more than a company—we’re crafting India’s first
              Gourmet Food & Beverage platform where you can dream bigger,
              innovate freely, grow as a team, and be the true recipe behind our
              success.
            </p>
          </div>
          <div className="mt-8 flex justify-center">
            <Link href="" className="site_btn border-2 hover:border-btn ">
              Search Open Role
            </Link>
          </div>
        </div>
      </section>

      {/* join section */}
      <JoinSaksham />

      {/* career section */}

      <section className="bg-soft-gold  py-5 md:py-10">
        <div className="container mx-auto px-6">
          <h2 className="sec-title">Wherever You Are In Your Career</h2>
          <div className="grid lg:grid-cols-12 gap-10 items-start  mt-4 md:mt-8 4xl:!mt-15">
            <div className="lg:col-span-7">
              <ul className=" mt-4 md:mt-10 space-y-2 md:space-y-4">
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
                <Image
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

      {/* belong section */}
      <section className=" bg-soft-gold py-5 md:py-10">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl">
            <h2 className="sec-title">You Belong at Shaksham</h2>
            <p className="sec-details">
              Every individual brings a unique story, talent, and perspective.
              At Shaksham, we nurture an environment where everyone feels
              respected, valued, and empowered to grow—because together, we
              thrive as one team.
            </p>
          </div>

          {/* Blocks */}
          <div className="mt-12 space-y-12">
            {/* Block 1 (image left, text right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5  ">
                <div className="flex flex-col gap-4 md:gap-10">
                  <div>
                    <Image
                      src="/assets/images/shakshaym-career.jpg"
                      alt="Community"
                      width={900}
                      height={600}
                      className="object-cover w-full h-70 md:h-100 4xl:!h-150"
                    />
                  </div>
                  <div>
                    <h3 className=" text-xl md:text-2xl font-semibold text-black">
                      Connected
                    </h3>
                    <p className="mt-3 text-light-dark text-lg 4xl:!text-xl leading-relaxed">
                      We believe in building genuine bonds—fostering trust,
                      teamwork, and a sense of belonging for everyone at
                      Shaksham.
                    </p>

                    <div className="mt-6">
                      <Link
                        href="#"
                        className="inline-flex items-center gap-2 rounded-md border border-btn bg-off-white hover:shadow-md  px-5 py-3 4xl:!px-6 4xl:!py-4 text-sm md:text-base 4xl:!text-xl font-medium text-btn transition"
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
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 ">
                <div className="flex flex-col gap-10 lg:gap-30 4xl!:gap-50">
                  <div className="flex flex-col gap-4 md:gap-10">
                    <div>
                      <Image
                        src="/assets/images/shakshaym-career.jpg"
                        alt="Community"
                        className="object-cover w-full h-70 4xl:!h-100"
                    height={400} 
              width={600}
                      />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-medium text-black">
                        Join a Supportive Team
                      </h3>
                      <p className="mt-3 text-light-dark text-base sm:text-lg 4xl:!text-xl leading-relaxed">
                        Our collaborative environment ensures everyone has a
                        voice and space to grow. We celebrate diverse
                        perspectives and encourage continuous learning.
                      </p>

                      <div className="mt-6">
                        <Link
                          href="#"
                          className="inline-flex items-center gap-2 rounded-md border border-btn bg-off-white hover:shadow-md  px-5 py-3 4xl:!px-6 4xl:!py-4 text-sm md:text-base 4xl:!text-xl font-medium text-btn transition"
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
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-col gap-4 md:gap-10">
                      <div>
                        <Image
                          src="/assets/images/shakshaym-career.jpg"
                          alt="Community"
                          width={900}
                          height={600}
                          className="object-cover w-full h-70 4xl:!h-100"
                        />
                      </div>
                      <div className="">
                        <h3 className=" text-xl md:text-2xl font-medium text-black">
                          Physical
                        </h3>
                        <p className="mt-3 text-light-dark text-base sm:text-lg 4xl:!text-xl leading-relaxed">
                          We promote a healthy lifestyle with initiatives that
                          nurture your strength, energy, and overall physical
                          well-being.
                        </p>

                        <div className="mt-6">
                          <Link
                            href="#"
                            className="inline-flex items-center gap-2 rounded-md border border-btn bg-off-white hover:shadow-md  px-5 py-3 4xl:!px-6 4xl:!py-4 text-sm md:text-base 4xl:!text-xl font-medium text-btn transition"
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
                          </Link>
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
                <div className="flex flex-col gap-4 md:gap-10">
                  <div>
                    <Image
                      src="/assets/images/purposful.jpg"
                      alt="Community"
                      width={900}
                      height={600}
                      className="object-cover w-full h-70 md:h-100 4xl:!h-150"
                    />
                  </div>
                  <div>
                    <h3 className=" text-xl md:text-2xl font-semibold text-black">
                      Purposeful
                    </h3>
                    <p className="mt-3 text-light-dark  text-base sm:text-lg 4xl:!text-xl leading-relaxed">
                      At Saksham, we align every role with a greater
                      purpose—empowering our people, customers, and communities
                      to grow together.
                    </p>

                    <div className="mt-6">
                      <Link
                        href="#"
                        className="inline-flex items-center gap-2 rounded-md border border-btn bg-off-white hover:shadow-md  px-5 py-3 4xl:!px-6 4xl:!py-4 text-sm md:text-base 4xl:!text-xl font-medium text-btn transition"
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
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 ">
                <div className="flex flex-col  gap-10 lg:gap-30 4xl!:gap-50">
                  <div className="flex flex-col gap-4 md:gap-10">
                    <div>
                      <Image
                        src="/assets/images/employee.jpg"
                        alt="Community"
                        width={900}
                        height={600}
                        className="object-cover w-full h-70 4xl:!h-100"
                      />
                    </div>
                    <div>
                      <h3 className=" text-xl md:text-2xl font-medium text-black">
                        Financial
                      </h3>
                      <p className="mt-3 text-light-dark text-base sm:text-lg 4xl:!text-xl leading-relaxed">
                        At Saksham, we value your contributions by offering
                        competitive rewards and benefits designed to support
                        your goals and lifestyle.
                      </p>

                      <div className="mt-6">
                        <Link
                          href="#"
                          className="inline-flex items-center gap-2 rounded-md border border-btn bg-off-white hover:shadow-md  px-5 py-3 4xl:!px-6 4xl:!py-4 text-sm md:text-base 4xl:!text-xl font-medium text-btn transition"
                          aria-label="Learn more about Shaksham"
                        >
                          <span className="leading-none">
                            Explore learning & development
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
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-col gap-4 md:gap-10">
                      <div>
                        <Image
                          src="/assets/images/financial.jpg"
                          alt="Community"
                          width={900}
                          height={600}
                          className="object-cover w-full h-70 4xl:!h-100"
                        />
                      </div>
                      <div className="">
                        <h3 className="text-xl md:text-2xl font-medium text-black">
                          Financial
                        </h3>
                        <p className="mt-3 text-light-dark text-base sm:text-lg 4xl:!text-xl leading-relaxed">
                          We promote a healthy lifestyle with initiatives that
                          nurture your strength, energy, and overall physical
                          well-being.
                        </p>

                        <div className="mt-6">
                          <Link
                            href="#"
                            className="inline-flex items-center gap-2 rounded-md border border-btn bg-off-white hover:shadow-md  px-5 py-3 4xl:!px-6 4xl:!py-4 text-sm md:text-base 4xl:!text-xl font-medium text-btn transition"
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
                          </Link>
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

      {/* belong number section */}
      <BelongStats />
    </>
  );
}
