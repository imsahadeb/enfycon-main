import Link from "next/link";
import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import { usStaffingCategories } from "@/data/usStaffingServices";

const USStaffingServicesOverview = () => (
  <>
    <section className="us-staffing-overview-hero">
      <div className="container">
        <div className="us-staffing-overview-hero__copy">
          <span className="us-staffing-eyebrow">Staffing across the United States</span>
          <h1>People who move your business forward.</h1>
          <p>Alcalix connects U.S. employers with IT and non-IT talent through flexible contract staffing and direct hire recruiting.</p>
          <ButtonPrimary text="Talk to a staffing specialist" url="/contact-us" />
        </div>
      </div>
    </section>
    <section className="us-staffing-services-list section-gap" aria-labelledby="us-staffing-services-title">
      <div className="container">
        <div className="us-staffing-section-heading">
          <span className="us-staffing-eyebrow">Our services</span>
          <h2 id="us-staffing-services-title">Staffing built around your hiring need.</h2>
          <p>Choose a service area to explore the roles and hiring support available to your team.</p>
        </div>
        <div className="us-staffing-category-grid">
          {usStaffingCategories.map((category, index) => (
            <article className="us-staffing-category" key={category.id}>
              <div className="us-staffing-category__topline"><span>0{index + 1}</span><span>U.S. staffing</span></div>
              <h3><Link href={`/services/${category.id}`}>{category.title}<span aria-hidden="true"> ↗</span></Link></h3>
              <p>{category.desc}</p>
              <ul>
                {category.services.map((service) => (
                  <li key={service.id}><Link href={`/services/${category.id}/${service.id}`}>{service.title}<span aria-hidden="true">→</span></Link></li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default USStaffingServicesOverview;
