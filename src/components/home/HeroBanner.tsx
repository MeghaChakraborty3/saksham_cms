import { fetchBannerData } from "@/services/home.service";

interface BannerItem {
  id: number;
  title: string;
  desktopImage: string;
  mobileImage?: string | null;
  description: string;
  content: string;
}

const HeroBanner = async () => {
  let banner: BannerItem | null = null;

  try {
    const response = await fetchBannerData("265f677b-ddd0-4c39-9463-932e3dc52cef");

    if (
      response?.status &&
      Array.isArray(response.singlebannerData) &&
      response.singlebannerData.length > 0
    ) {
      banner = response.singlebannerData[0];
    }
  } catch (error) {
    console.error("Error fetching banner data:", error);
  }


  if (!banner) {
    return null;
  }

  const normalizeHeading = (html: string): string => {
    if (!html) return "";
    return html
      .replace(/<h1>/gi, "") 
      .replace(/<\/h1>/gi, "")
      .replace(/<h2>/gi, "")
      .replace(/<\/h2>/gi, "")
      .replace(/<h3>/gi, "")
      .replace(/<\/h3>/gi, "")
      .trim();
  };

  return (
    <section
      className="h-auto md:min-h-[85vh] py-20 md:0"
      style={{
        // backgroundImage: "url('/assets/images/herro_banner.jpg')",
        backgroundImage: `url(${
          banner.desktopImage || banner.mobileImage || "/assets/images/herro_banner.jpg"
        })`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        width: '100%',
      }}
    >
      <div className="container">
        <div className="flex flex-col justify-center h-auto md:min-h-[85vh] lg:max-w-[60%]">
          <h1
           className="text-4xl md:text-6xl lg:text-7xl 2xl:text-[70px] 4xl:!text-8xl font-bold text-white tracking-[2px]"
            dangerouslySetInnerHTML={{ __html: normalizeHeading(banner.description) }}
          />
          <div
            className="text-white text-xl md:text-2xl pt-10 tracking-[5%] italic"
            dangerouslySetInnerHTML={{ __html: banner.content }}
          />
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
