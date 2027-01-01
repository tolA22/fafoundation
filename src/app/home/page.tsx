"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

import PillButton from "../_shared/ui_components/button";
import FafFocus from "./focus";
import { useStateContext } from "../StateContext";
import { useRouter } from "next/navigation";
// import FafStories from "./stories";

export default function FafHome() {
  const [screenWidth, setScreenWidth] = useState<number>(0);
  const { setFounderText, setValue } = useStateContext();
  const route = useRouter();

  useEffect(() => {
    // This will only run on the client side
    setScreenWidth(window.screen.availWidth);
    setValue(false);
    setFounderText(false);
  }, []);

  return (
    <div className="bg-[#0B3434] h-full min-h-[200px] lg:h-auto">
      <div className='bg-[url("/hero_mobile.svg")] md:bg-[url("/hero.svg")] bg-cover bg-no-repeat md:bg-right lg:bg-center min-h-[1200px] md:min-h-[640px] lg:min-h-[810px] px-4 md:px-10 lg:px-24 pb-4'>
        <section className="flex flex-col md:flex-row">
          <section className="pt-40 lg:pt-60 md:max-w-[50%] lg:max-w-[40%]">
            <section>
              <h1 className="text-[36px] leading-[44.64px] md:text-[44px] md:leading-[50px] lg:text-[60px] lg:leading-[62.4px] font-sentient_italic font-medium  pb-6 text-white">
                Creating Positive Change & Improving Lives
              </h1>
              <h3 className="text-base font-aventa font-normal text-white/80 leading-[24.64px]">
                A thriving society where every individual has access to
                essential resources and opportunities for growth and
                development, promoting holistic well-being
              </h3>
            </section>
            <section className="pb-4 pt-8 flex gap gap-x-3">
              <PillButton
                action={() => {
                  route.push("/about");
                }}
                buttonText="Learn More"
              />
              <PillButton
                action={() => {
                  route.push("/donate");
                }}
                buttonText="Donate Now"
                color="yellow"
              />
            </section>
          </section>
        </section>
      </div>
      <section id="faf_focus_section " className="">
        <FafFocus />
      </section>
      {/* <section id="faf_stories_section">
        <FafStories />
      </section> */}
    </div>
  );
}
