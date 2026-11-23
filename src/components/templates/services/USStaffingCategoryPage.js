import Link from "next/link";
import Image from "next/image";
import ApproachSection from "@/components/sections/services/cyber/ApproachSection";
import WhyUsSection from "@/components/sections/services/WhyUsSection";
import Faq2 from "@/components/sections/faq/Faq2";
import FullScreenHero from "@/components/sections/hero/FullScreenHero";

const USStaffingCategoryPage = ({ category }) => (
  <>
    <FullScreenHero
      title={category.title}
      text={category.desc}
      breadcrums={[{ name: "Services", path: "/services" }]}
      image={category.image}
      imageAlt={`${category.title} recruiting`}
      variant={category.heroStyle}
    />
    <section className="us-staffing-category-detail us-staffing-detail__overview section-gap" aria-labelledby="category-overview-title">
      <div className="container">
        <div className="row align-items-center gy-4">
          <div className="col-lg-6">
            <span className="us-staffing-eyebrow">Staffing across the United States</span>
            <h2 id="category-overview-title">{category.overviewTitle}</h2>
            {category.overview.split("\n\n").map((paragraph) => <p className="us-staffing-detail__intro" key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="col-lg-5 offset-lg-1">
            <div className="us-staffing-detail__media">
              <Image src={category.overviewImage} alt={category.overviewImageAlt} fill sizes="(max-width: 991px) 100vw, 42vw" />
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="us-staffing-category-detail section-gap" aria-labelledby="category-service-list-title">
      <div className="container">
        <div className="us-staffing-section-heading us-staffing-section-heading--left">
          <span className="us-staffing-eyebrow">Explore this service</span>
          <h2 id="category-service-list-title">Find the right support for your team.</h2>
          <p>Review the talent areas below, then talk with our team about the role, location, and hiring timeline you have in mind.</p>
        </div>
        <div className="us-staffing-subservice-list">
          {category.services.map((service, index) => (
            <Link className="us-staffing-subservice" href={`/services/${category.id}/${service.id}`} key={service.id}>
              <span className="us-staffing-subservice__number">0{index + 1}</span>
              <span className="us-staffing-subservice__copy"><strong>{service.title}</strong><span>{service.desc}</span></span>
              <span className="us-staffing-subservice__arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
    <ApproachSection approach={{ title: category.approachTitle, desc: category.approachDesc, items: category.approachItems }} />
    <WhyUsSection items={category.whyUsItems} description={category.desc} />
    <Faq2
      data={category.faqs}
      type={3}
      title="Frequently asked questions"
      desc={category.faqIntro}
      rightTitle="Common questions"
      buttonText="Talk to a specialist"
      imageSrc={category.faqImage}
      imageAlt={`${category.title} staffing team`}
    />
  </>
);

export default USStaffingCategoryPage;
