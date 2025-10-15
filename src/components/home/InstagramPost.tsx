"use client";

import { HomeSection } from '@/types/home.type';
import { Instagram } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

// Define types
interface Post {
  src: string;
  title: string;
  link: string;
}

interface PostProps {
  data: HomeSection | undefined;
}

const InstagramPost = ({ data }: PostProps) => {
  const [visible, setVisible] = useState<number[]>([]);
  const refs = useRef<Array<HTMLAnchorElement | null>>([]);


  const posts: Post[] = (data?.subsections || [])
    .map((item) => {
      // Extract URL from description: <p>https://instagram.com/p/ABC123</p>
      const urlMatch = item.description?.replace(/\s+/g, ' ').match(/<p[^>]*>(https?:\/\/[^\s<]+)<\/p>/i);
      const link = urlMatch ? urlMatch[1].trim() : 'https://instagram.com';


      const src = item.image ? item.image.trim() : '/assets/images/placeholder.jpg';

      return {
        src,
        title: item.title || 'View Post',
        link,
      };
    })

    .filter((post) => post.src && !post.src.includes('placeholder') || post.link !== 'https://instagram.com');

  // Intersection Observer for mobile stagger effect
  useEffect(() => {
    const elements = refs.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute('data-index'));
          if (window.innerWidth < 768) {
            if (entry.isIntersecting) {
              setTimeout(() => {
                setVisible((prev) => [...new Set([...prev, index])]);
              }, index * 150);
            } else {
              setVisible((prev) => prev.filter((i) => i !== index));
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    elements.forEach((el) => el && observer.observe(el));
    return () => {
      elements.forEach((el) => el && observer.unobserve(el));
    };
  }, []);

  // Don't render if no valid posts
  if (!data || posts.length === 0) {
    return (
      <section
        className="py-10 mt-10 md:mt-20"
        style={{
          background: 'linear-gradient(180deg, #C99B2B 0%, #8B5430 75%)',
        }}
      >
        <div className="container text-center">
          <h2 className="sec-title !text-white">{data?.title || 'From Our Instagram'}</h2>
          <p className="sec-details !text-white">No posts available.</p>
        </div>
      </section>
    );
  }

  return (
    <section
      className="pt-10 mt-10 md:mt-20"
      style={{
        background: 'linear-gradient(180deg, #C99B2B 0%, #8B5430 75%)',
      }}
    >
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center max-w-4xl mx-auto pb-8 md:pb-12">
          <h2 className="sec-title !text-white">{data.title}</h2>
          <div
            className="sec-details !text-white"
            dangerouslySetInnerHTML={{ __html: data.shortDescription }}
          />
        </div>

        {/* Instagram Posts Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {posts.map((post, index) => (
            <Link
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              key={index}
              ref={(el) => {
                refs.current[index] = el;
              }}
              data-index={index}
              className="relative group overflow-hidden cursor-pointer"
            >
              {/* Image */}
              <Image
                src={post.src}
                alt={post.title}
                width={300}
                height={400}
                className="w-full h-40 sm:h-60 2xl:h-100 4xl:!h-120 object-cover transform transition-transform duration-500 group-hover:scale-110 ease-in"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = '/assets/images/placeholder.jpg';
                }}
              />

              {/* Overlay */}
              <div
                className={`absolute inset-0 flex items-center justify-center 
                  transition-all duration-700 ease-in
                  bg-[rgba(201,155,43,0.71)]
                  ${visible.includes(index)
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
                  }
                  md:opacity-0 md:group-hover:opacity-100 md:translate-y-0`}
              >
                <div className="flex items-center gap-2">
                  <Instagram className="text-white w-5 h-5 sm:w-8 sm:h-8 transition-all duration-500" />
                  <p className="text-white text-base sm:text-2xl font-satisfy tracking-widest">
                    {post.title}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramPost;
