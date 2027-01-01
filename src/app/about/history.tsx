import HomeSection from "../_shared/ui_components/home_section";

export default function History() {
  return (
    <section
      id="our_history"
      className="mt-[4rem] lg:mt-[8rem] px-4 md:px-10 lg:px-0 lg:w-[80%] lg:mx-auto"
    >
      <HomeSection
        title="OUR HISTORY"
        description="Born out of a desire to serve"
        center
      />
      <div className="mt-8 lg:mt-12 max-w-[800px] mx-auto flex flex-col gap-5 font-aventa text-[#072222] text-base lg:text-lg leading-relaxed">
        <p>
          Funmilayo Akinrimisi Foundation was established by Funmilayo
          Akinrimisi, a board-certified Psychiatric-Mental Health Nurse
          Practitioner with a passion for humanitarian service, mental health
          advocacy, and improving the lives of vulnerable and underserved people.
        </p>
        <p>
          She saw how poverty, limited educational opportunities, and inadequate
          access to healthcare hold people back, and envisioned an organization
          that would provide immediate help while creating lasting opportunities
          for personal growth and economic independence.
        </p>
        <p>
          Her experience in psychiatric healthcare is why mental health has a
          special place in our work. Our long-term vision includes establishing
          mental health and rehabilitation facilities where vulnerable people can
          receive safe accommodation, care, and counseling with dignity.
        </p>
      </div>
      <div className="mt-10 lg:mt-14 max-w-[800px] mx-auto rounded-2xl lg:rounded-[50px] bg-[#0B3434] px-6 py-10 lg:p-14 text-center">
        <p className="font-aventa_Medium text-sm text-[#FFFFFFCC]">OUR MOTTO</p>
        <p className="mt-3 font-sentient_italic font-medium text-[#EAE5D3] text-2xl leading-9 lg:text-[36px] lg:leading-[46px]">
          Restoring Hope, Empowering Lives, and Transforming Communities
        </p>
      </div>
    </section>
  );
}
