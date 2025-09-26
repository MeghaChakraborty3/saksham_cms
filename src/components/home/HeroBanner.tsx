'use client';

const HeroBanner = () => {
  return (
    <section
      className="h-auto md:min-h-[85vh] py-20 md:0"
      style={{
        backgroundImage: "url('/assets/images/herro_banner.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        width: '100%',
      }}
    >
       <div className="container">
          <div className="flex flex-col justify-center h-auto md:min-h-[85vh] lg:max-w-[60%]">
            <h1 className="text-4xl md:text-6xl lg:text-7xl 2xl:text-[70px] 4xl:!text-8xl font-bold text-white tracking-[2px]">
              House of Premium Food & Beverage Products
            </h1>
            <p className="text-white text-xl md:text-2xl pt-10 tracking-[5%] italic">
              Bringing the best Food & Beverage Brands to your table.
            </p>
          </div>
        </div>
    </section>
  );
};

export default HeroBanner;