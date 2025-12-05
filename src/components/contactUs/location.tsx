"use client";

import { MapPin, Phone, PhoneCall } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const DEBUG = false; // set true only for local debugging

export default function Location() {
  // locations defined first
  const locations = useMemo(
    () => [
      {
        id: 1,
        title: "Head Office",
        address: ["321-S, Chirag Dilli,\nNew Delhi-110 017"],
        loc: "28.6139,77.2090",
        phones: ["+91 1141630336, 29253545, 41664819"],
      },
      {
        id: 2,
        title: "Corporate Office & Beverage Studio",
        address: [
          "125-126, First Floor, Suncity Business Tower\nGolf Course Road, Sector-54\nGurgaon – 122002, Haryana",
        ],
        loc: "28.4595,77.0266",
        phones: ["+91 124 4421860"],
      },
      {
        id: 3,
        title: "Regional Office (Mumbai)",
        address: [
          "Innov8, 5th Floor, PAN Infotech,\nSag Baug, Marol, Andheri East\nMumbai - 400059",
        ],
        loc: "19.1196,72.8697",
        phones: [],
      },
      {
        id: 4,
        title: "Distribution Centre",
        address: [
          "Plot No 97, Sector 53,\nPhase 5, HSIIDC\nKundli-131028\nSonepat, Haryana",
        ],
        loc: "28.8254,77.0767",
        phones: ["+91 9810787926"],
      },
    ],
    []
  );

  // initialize selected to the first location immediately (avoids race)
  const [selected, setSelected] = useState<number | null>(
    () => locations[0]?.id ?? null
  );
  const [mapSrc, setMapSrc] = useState("");

  // derive activeLocation
  const activeLocation = useMemo(
    () => locations.find((l) => l.id === selected) ?? locations[0],
    [locations, selected]
  );

  // update map whenever selected / activeLocation changes
  useEffect(() => {
    if (!activeLocation) {
      setMapSrc("");
      return;
    }

    // defensive: ensure loc exists and is valid
    if (activeLocation.loc && typeof activeLocation.loc === "string") {
      const parts = activeLocation.loc.split(",").map((s) => s.trim());
      if (parts.length >= 2 && parts[0] && parts[1]) {
        const [lat, lng] = parts;
        setMapSrc(
          `https://www.google.com/maps?q=${encodeURIComponent(
            `${lat},${lng}`
          )}&z=15&output=embed`
        );
        if (DEBUG)
          console.log("Map set to coords:", activeLocation.title, lat, lng);
        return;
      }
    }

    // fallback to address string if loc not valid
    if (
      Array.isArray(activeLocation.address) &&
      activeLocation.address.length
    ) {
      // join with space for query (addresses keep \n for display)
      const q = activeLocation.address.join(" ");
      setMapSrc(
        `https://www.google.com/maps?q=${encodeURIComponent(
          q
        )}&z=15&output=embed`
      );
      if (DEBUG) console.log("Map set to address:", q);
      return;
    }

    setMapSrc("");
    if (DEBUG) console.log("No map source for:", activeLocation);
  }, [activeLocation]);

  // debug: log selected changes (optional)
  useEffect(() => {
    if (DEBUG) console.log("Selected location id:", selected);
  }, [selected]);

  return (
    <section className="py-10 md:py-20 bg-soft-gold">
      <div className="container mx-auto">
        <div className="rounded-lg">
          <div className="grid grid-cols-1 lg:grid-cols-11 gap-x-6 lg:gap-y-6">
            {/* LEFT — LOCATION LIST */}
            <div className="md:col-span-5 ">
              <div className="grid grid-cols-1 sm:grid-cols-2   gap-4 h-full w-full">
                {locations.map((loc) => {
                  return (
                    <div
                      key={loc.id}
                      className="flex flex-col gap-4 p-4 bg-secondary/20 rounded-2xl"
                    >
                      <div className="">
                        <h3 className="font-semibold  text-secondary text-base md:text-xl 4xl:!text-22">
                          {loc.title}
                        </h3>

                        {/* address (Only Clickable Part) */}
                        <div className="py-2 gap-2 text-drakgray flex flex-col 4xl:!text-xl">
                          {(loc.address || []).map((line, idx) => (
                            <button
                              key={`${loc.id}-addr-${idx}`}
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setSelected(loc.id);
                                if (DEBUG)
                                  console.log(
                                    "Address clicked:",
                                    loc.title,
                                    "line:",
                                    idx
                                  );
                              }}
                              className="inline-flex items-start gap-2 p-0 text-left"
                              aria-label={`Show ${loc.title} on map`}
                            >
                              <MapPin
                                strokeWidth={2}
                                className=" text-drakgray shrink-0 mt-0.5"
                              />
                              {/* IMPORTANT: whitespace-pre-line makes \n work */}
                              <span className="whitespace-pre-line cursor-pointer underline-none">
                                {line}
                              </span>
                            </button>
                          ))}
                        </div>

                        {/* PHONE NUMBERS */}
                        <div className="gap-2 flex flex-col">
                          {(loc.phones || []).map((phone, idx) => (
                            <a
                              key={`${loc.id}-phone-${idx}`}
                              href={`tel:${phone.replace(/\s+/g, "")}`}
                              className="inline-flex items-center gap-2 text-base 4xl:!text-xl"
                              onClick={(e) => {
                                // allow the phone link to work, don't change selection
                                e.stopPropagation();
                              }}
                            >
                              <PhoneCall
                                strokeWidth={2}
                                className="text-drakgray shrink-0"
                              />

                              <span className="text-drakgray">{phone}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* RIGHT — MAP */}
            <div className="md:col-span-6 order-first md:order-last">
              <div className="w-full h-60 sm:h-100 lg:h-[-webkit-fill-available] overflow-hidden  rounded-2xl">
                {mapSrc ? (
                  <iframe
                    title={activeLocation?.title ?? "Map"}
                    src={mapSrc}
                    width="100%"
                    height="100%"
                    loading="lazy"
                    style={{ border: 0 }}
                    allowFullScreen
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-black">
                    Loading map…
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
