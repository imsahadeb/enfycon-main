import Image from "next/image";
import ApproachSection from "@/components/sections/services/cyber/ApproachSection";
import WhyUsSection from "@/components/sections/services/WhyUsSection";
import Faq2 from "@/components/sections/faq/Faq2";
import ServicePageHero from "@/components/templates/services/ServicePageHero";

const USStaffingDetailTemplate = ({ category, service }) => (
  <>
    <ServicePageHero
      serviceSlug={service.id}
      breadcrums={[
        { name: "Services", path: "/services" },
        { name: category.title, path: `/services/${category.id}` },
      ]}
    />
    <section className="us-staffing-detail us-staffing-detail__overview section-gap" aria-labelledby="staffing-overview-title">
      <div className="container">
        <div className="row align-items-start gy-4">
          <div className="col-lg-6">
            <span className="us-staffing-eyebrow">{category.title}</span>
            <h2 id="staffing-overview-title">{service.overviewTitle}</h2>
            {service.overview.split("\n\n").map((paragraph) => (
              <p className="us-staffing-detail__intro" key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="col-lg-5 offset-lg-1">
            <div className="us-staffing-detail__media">
              <Image src={service.overviewImage} alt={service.overviewImageAlt} fill sizes="(max-width: 991px) 100vw, 42vw" />
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="us-staffing-detail__roles section-gap" aria-labelledby="staffing-roles-title">
      <div className="container">
        <div className="row align-items-center gy-4">
          <div className="col-lg-5">
            <span className="us-staffing-eyebrow">Talent we recruit</span>
            <h2 id="staffing-roles-title">Roles that support this work.</h2>
            <div className="us-staffing-role-list">
              {service.focus.map((role, index) => (
                <div className="us-staffing-role" key={role}>
                  <span className="us-staffing-role__number">0{index + 1}</span>
                  <div><h3>{role}</h3><p>{service.roleDetails[index]}</p></div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-6 offset-lg-1">
            <div className="us-staffing-detail__media us-staffing-detail__media--roles">
              <Image src={service.img4} alt={service.imageAlt} fill sizes="(max-width: 991px) 100vw, 50vw" />
            </div>
          </div>
        </div>
      </div>
    </section>
    <ApproachSection
      approach={{
        title: service.approachTitle,
        desc: service.approachDesc,
        items: service.approachItems,
      }}
    />
    <WhyUsSection items={service.whyUsItems} description={service.whyUsIntro} />
    <Faq2
      data={service.faqs}
      type={3}
      title="Frequently asked questions"
      desc={service.faqIntro}
      rightTitle="Common questions"
      buttonText="Talk to a specialist"
      imageSrc={service.faqImage}
      imageAlt={`${service.title} staffing team`}
    />
  </>
);

export default USStaffingDetailTemplate;
