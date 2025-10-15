import { AboutSection } from '@/app/about-us/page';
import Image from 'next/image';
import React from 'react';


export default function OurNetwork({ data }: { data: AboutSection | undefined }) {
  if (!data) return null;

  return (
    <section className="md:py-20 py-10">
      <div className="container">
        <div className="mb-8 md:mb-12 text-center">
          <h2 className="sec-title text-center">{data.title}</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 md:gap-8">
          {data.subsections.map((item) => (
            <div key={item.id} className="bg-white p-3 sm:p-6 shadow-lg hover:shadow-lg transition">
              <div className="w-12 h-12 md:h-16 md:w-16 flex items-center justify-center bg-btn text-white rounded-full mb-4">
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={64}
                    height={64}
                  />
                )}
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-black mb-2">{item.title}</h3>
              <div
                className="text-black text-base 4xl:text-xl"
                dangerouslySetInnerHTML={{ __html: item.description }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}