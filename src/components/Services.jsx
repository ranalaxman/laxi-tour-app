import Title from "./Title";
import { services } from "../data";
import Service from "./Service";
const Services = () => {
  return (
    <section className="section services" id="services">
      <Title title={"Our"} subTitle={"Services"} />
      <div className="section-center services-center">
        {services.map((serviceData) => {
          return <Service key={serviceData.id} {...serviceData} />;
        })}
      </div>
    </section>
  );
};

export default Services;
