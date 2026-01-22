import React from "react";
import Image from "next/image";
import { BeverageSection } from '@/app/beverage-studio/page';

export default function TrainingModules({ data }: { data: BeverageSection | undefined }) {
  if (!data) return null;

  return (
    <section className="py-10 md:py-20 bg-white">
      <div className="container xl:px-30!">
        <div className="pb-8 md:pb-12 ">
          <h2 className="sec-title text-center">
            {data?.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 items-start">
          {data.subsections.map((item) => (
            <article key={item.id} className="flex flex-col">
              <div className="w-full overflow-hidden">
                <div className="w-full overflow-hidden">
                  <Image
                    src={item?.image}
                    alt={item.title}
                    width={700}
                    height={900}
                    className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
                    unoptimized
                  />
                </div>
              </div>

              <div className="mt-3 md:mt-6">
                <h3 className="text-secondary text-xl md:text-2xl 4xl:text-3xl! font-semibold mb-0 md:mb-3">
                  {item?.title}
                </h3>

                <p
                  className="text-primary text-base md:text-lg 4xl:text-22! leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: item?.description,
                  }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
