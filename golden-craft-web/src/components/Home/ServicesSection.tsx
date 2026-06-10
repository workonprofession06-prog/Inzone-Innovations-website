import { Lightbulb, Home, Trees } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      icon: Lightbulb,
      title: 'Lighting Design',
      description: 'Transform your space with expertly crafted lighting solutions that enhance ambiance and functionality.',
    },
    {
      icon: Home,
      title: 'Interior Design',
      description: 'Comprehensive interior design services that blend luxury, comfort, and modern aesthetics.',
    },
    {
      icon: Trees,
      title: 'Outdoor Design',
      description: 'Create stunning outdoor spaces that seamlessly connect with your interior design vision.',
    },
  ];

  return (
    <section id="services" className="section">
      <div className="container">
        <div className="text-center mb-16 fade-in">
          <h2 className="heading-lg text-gold mb-4">Our Services</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="card text-center fade-in">
              <div className="mb-6">
                <service.icon size={48} className="text-gold mx-auto" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-foreground">
                {service.title}
              </h3>
              <p className="text-text-secondary leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;