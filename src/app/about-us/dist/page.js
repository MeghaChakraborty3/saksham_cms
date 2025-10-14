"use strict";
exports.__esModule = true;
var image_1 = require("next/image");
var link_1 = require("next/link");
var react_1 = require("react");
var CORE_ITEMS = [
    {
        id: 1,
        year: "2022",
        title: "Company Founded",
        description: "Launched with a vision to bring premium food and beverage brands to India."
    },
    {
        id: 2,
        year: "2023",
        title: "Expanded Product Range",
        description: "Introduced new global brands, strengthening our portfolio and reach."
    },
    {
        id: 3,
        year: "2024",
        title: "New Partnerships",
        description: "Built strategic alliances to ensure smooth distribution and customer satisfaction."
    },
    {
        id: 4,
        year: "2025",
        title: "Major Milestone",
        description: "Achieved nationwide presence with trusted brands and efficient supply chain."
    },
];
function AboutUs() {
    return (react_1["default"].createElement(react_1["default"].Fragment, null,
        react_1["default"].createElement("section", { className: "py-10 md:py-20", style: {
                backgroundImage: "url('/assets/images/about_us_banner.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                position: "relative"
            } },
            react_1["default"].createElement("div", { className: "absolute inset-0 bg-black/60 z-0" }),
            react_1["default"].createElement("div", { className: "container" },
                react_1["default"].createElement("div", { className: "text-center text-white z-20 relative" },
                    react_1["default"].createElement("h1", { className: "page-m-title " }, "About "),
                    react_1["default"].createElement("div", { className: "text-white text-sm sm:text-lg md:text-xl  4xl:text-2xl tracking-normal font-light leading-relaxed" },
                        react_1["default"].createElement("p", { className: " py-5 " }, "Founded in 2002, Saksham is a leading importer and distributor of premium food and beverage brands in India. With a vision to bring world-class products to Indian consumers, we proudly partner with iconic global names such as MONIN, Mutti, Bonne Maman, Toschi, Fever-Tree, Olitalia, Sanpellegrino, and more."),
                        react_1["default"].createElement("p", { className: " py-5" }, "Our philosophy is built on the belief that premium brands offer more than products\u2014they deliver experiences. Backed by strong industry insights, a proactive business model, and a robust nationwide distribution network, we ensure excellence in quality, service, and reach."),
                        react_1["default"].createElement("p", { className: " py-5" }, "Headquartered in Delhi, with offices in Gurgaon and Mumbai, Saksham continues to expand its portfolio, bringing authentic international flavors closer to India every day."))))),
        react_1["default"].createElement("section", { className: "py-10 md:py-20 bg-soft-gold" },
            react_1["default"].createElement("div", { className: "container " },
                react_1["default"].createElement("div", { className: "text-center  2xl:max-w-5xl 4xl:max-w-6xl mx-auto pb-4" },
                    react_1["default"].createElement("h2", { className: "sec-title" }, "Our Team"),
                    react_1["default"].createElement("p", { className: "sec-details" }, "Behind Saksham\u2019s success is a passionate team of professionals who bring vision, creativity, and expertise together. Each member plays a vital role in driving innovation, ensuring excellence, and building strong partnerships across the food and beverage industry.")),
                react_1["default"].createElement("div", { className: "text-center" },
                    react_1["default"].createElement(link_1["default"], { className: "site_btn hover:border-btn border-2", href: "#" }, "Join Our Team")),
                react_1["default"].createElement("div", { className: " pt-8 md:pt-15" },
                    react_1["default"].createElement(image_1["default"], { src: "/assets/images/our-team.jpg", alt: "our_team", className: "mx-auto border-4 border-btn rounded-3xl ", height: 400, width: 600 })))),
        react_1["default"].createElement("section", { className: "md:py-20 py-10 " },
            react_1["default"].createElement("div", { className: "container" },
                react_1["default"].createElement("div", { className: "mb-8 md:mb-12 text-center" },
                    react_1["default"].createElement("h2", { className: "sec-title text-center " }, "Our Network")),
                react_1["default"].createElement("div", { className: "grid  grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 md:gap-8" },
                    react_1["default"].createElement("div", { className: "bg-white p-3 sm:p-6  shadow-lg hover:shadow-lg transition" },
                        react_1["default"].createElement("div", { className: "w-12 h-12 md:h-16 md:w-16 flex items-center justify-center bg-btn text-white rounded-full mb-4" },
                            react_1["default"].createElement("img", { src: "/assets/images/integrity.png", alt: "global" })),
                        react_1["default"].createElement("h3", { className: " text-xl md:text-2xl font-bold text-black mb-2" }, "Integrity"),
                        react_1["default"].createElement("p", { className: "text-black text-base 4xl:text-xl" }, "We uphold honesty, transparency, and ethical practices in everything we do.")),
                    react_1["default"].createElement("div", { className: "bg-white p-3 sm:p-6  shadow-lg hover:shadow-lg transition" },
                        react_1["default"].createElement("div", { className: "w-12 h-12 md:h-16 md:w-16 flex items-center justify-center bg-btn text-white rounded-full mb-4" },
                            react_1["default"].createElement("img", { src: "/assets/images/Quality.png", alt: "global" })),
                        react_1["default"].createElement("h3", { className: " text-xl md:text-2xl font-bold text-black mb-2" }, "Quality"),
                        react_1["default"].createElement("p", { className: "text-black text-base 4xl:text-xl" }, "Delivering premium products and services that exceed expectations is our standard.")),
                    react_1["default"].createElement("div", { className: "bg-white p-3 sm:p-6  shadow-lg hover:shadow-lg transition" },
                        react_1["default"].createElement("div", { className: "w-12 h-12 md:h-16 md:w-16 flex items-center justify-center bg-btn text-white rounded-full mb-4" },
                            react_1["default"].createElement("img", { src: "/assets/images/innovation.png", alt: "global" })),
                        react_1["default"].createElement("h3", { className: " text-xl md:text-2xl font-bold text-black mb-2" }, "Innovation"),
                        react_1["default"].createElement("p", { className: "text-black text-base 4xl:text-xl" }, "We embrace new ideas and technologies to stay ahead and create value.")),
                    react_1["default"].createElement("div", { className: "bg-white p-3 sm:p-6  shadow-lg hover:shadow-lg transition" },
                        react_1["default"].createElement("div", { className: "w-12 h-12 md:h-16 md:w-16 flex items-center justify-center bg-btn text-white rounded-full mb-4" },
                            react_1["default"].createElement("img", { src: "/assets/images/partnerships.png", alt: "global" })),
                        react_1["default"].createElement("h3", { className: " text-xl md:text-2xl font-bold text-black mb-2" }, "Partnerships"),
                        react_1["default"].createElement("p", { className: "text-black text-base 4xl:text-xl" }, "Building strong, lasting relationships with clients, partners, and communities."))))),
        react_1["default"].createElement("section", { className: "bg-soft-gold md:py-24 py-12" },
            react_1["default"].createElement("div", { className: "container" },
                react_1["default"].createElement("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" },
                    react_1["default"].createElement("div", { className: "lg:col-span-7" },
                        react_1["default"].createElement("div", { className: "pb-8 md:pb-12" },
                            react_1["default"].createElement("h2", { className: "sec-title" },
                                "Distribution Center",
                                react_1["default"].createElement("span", { className: "block" }, "\u2014 Kundli")),
                            react_1["default"].createElement("p", { className: "sec-details" }, "Our state-of-the-art facility ensures smooth operations, timely deliveries, and efficient inventory management. Every process is optimized to meet your business needs.")),
                        react_1["default"].createElement("button", { type: "button", className: "site_btn hover:border-btn border-2" }, "Explore Distribution")),
                    react_1["default"].createElement("div", { className: "lg:col-span-5 flex justify-center lg:justify-end" },
                        react_1["default"].createElement("div", { className: "relative w-full max-w-sm md:max-w-md" },
                            react_1["default"].createElement("div", { className: "border-b-2 border-r-2 border-btn pr-6 pb-6" },
                                react_1["default"].createElement("div", { className: "overflow-hidden" },
                                    react_1["default"].createElement("img", { src: "/assets/images/distribution_center.png", alt: "Distribution Center", className: "w-full h-auto object-cover transform hover:scale-105 transition duration-300 ease-in-out" })))))))),
        react_1["default"].createElement("section", { className: "py-12 md:py-20" },
            react_1["default"].createElement("div", { className: "container" },
                react_1["default"].createElement("div", { className: "text-center pb-8 md:pb-12" },
                    react_1["default"].createElement("h2", { className: "sec-title" }, "Our Core Values")),
                react_1["default"].createElement("div", { className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8 items-start" }, CORE_ITEMS.map(function (item) { return (react_1["default"].createElement("div", { key: item.id, className: "flex justify-center items-start" },
                    react_1["default"].createElement("div", { className: "relative" },
                        react_1["default"].createElement("div", { className: "rounded-full border-4 md:border-6 lg:border-8 border-btn p-4 md:p-6 lg:p-8", style: {
                                boxShadow: "0 6px 0 rgba(186, 138, 40, 0.06), inset 0 -8px 24px rgba(0,0,0,0.03)"
                            } },
                            react_1["default"].createElement("div", { className: "rounded-full bg-white w-44 h-44 md:w-48 md:h-48 4xl:w-52 4xl:h-52 flex flex-col items-center justify-center text-center", style: {
                                    boxShadow: "0px 4px 20px 0px rgba(0, 0, 0, 0.25)"
                                } },
                                react_1["default"].createElement("div", { className: "text-2xl md:text-3xl lg:text-4xl font-semibold tracking-[5px] text-black" }, item.year),
                                react_1["default"].createElement("div", { className: "mt-2 px-4" },
                                    react_1["default"].createElement("div", { className: "text-sm md:text-base font-semibold text-black" }, item.title),
                                    react_1["default"].createElement("p", { className: "text-xs md:text-sm text-black mt-2 leading-tight" }, item.description))))))); }))))));
}
exports["default"] = AboutUs;
