import HomeSection from "../_shared/ui_components/home_section";
import Profile from "./Profile";

export default function MeetTheTeam() {
  return (
    <section className="px-4 md:px-10 lg:px-0 lg:w-[80%] lg:mx-auto justify-center pt-[4rem] lg:pt-[8rem] pb-[4rem] lg:pb-[8rem]">
      <HomeSection
        title="MEET THE TEAM"
        description="A collective of passionate individuals"
        center
      />
      <section className="flex flex-col lg:flex-row items-center gap-4 lg:gap-6 justify-center pt-[4rem]">
        <Profile
          founder={true}
          name="Funmilayo Akinrinmisi"
          image="/p1.svg"
          text="Founder"
        />
        <Profile name="Akin Akinrinmisi" image="/p2.svg" text="Co-Founder" />
      </section>
    </section>
  );
}
