import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const DesigningSection = () => {
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);

  const accordionItems = [
    {
      title: 'Living Room Interior Design',
      content: 'Create stunning living spaces that blend comfort with luxury. Our designs focus on optimal space utilization, premium materials, and sophisticated aesthetics that reflect your personal style.',
    },
    {
      title: 'Commercial Office Room Interior Design',
      content: 'Transform your office into a productive and inspiring workspace. We specialize in modern office layouts that enhance productivity, incorporate brand identity, and create professional environments.',
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  return (
    <section className="section bg-background-secondary">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="fade-in">
            <img
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"
              alt="Luxury interior design showcase"
              className="rounded-2xl w-full h-96 object-cover shadow-large"
              loading="lazy"
            />
          </div>

          {/* Right Content */}
          <div className="fade-in">
            <h2 className="heading-md mb-6 text-foreground">
              Designing Your Dream With{' '}
              <span className="text-gold">Brilliance</span>
            </h2>
            
            <p className="text-text-secondary mb-8 leading-relaxed">
              Our bespoke design approach ensures every project reflects elegance 
              and precision. We craft spaces that are not just beautiful, but 
              functionally perfect for your lifestyle and business needs.
            </p>

            {/* Accordion */}
            <div className="space-y-4 mb-8">
              {accordionItems.map((item, index) => (
                <div key={index} className="card bg-card-hover">
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex items-center justify-between p-0 text-left"
                  >
                    <h3 className="font-semibold text-foreground">
                      {item.title}
                    </h3>
                    {openAccordion === index ? (
                      <ChevronUp className="text-gold" size={20} />
                    ) : (
                      <ChevronDown className="text-gold" size={20} />
                    )}
                  </button>
                  
                  <div className={`accordion-content ${openAccordion === index ? 'open' : ''}`}>
                    <p className="text-text-secondary text-sm leading-relaxed pt-4">
                      {item.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button className="btn btn-gold">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesigningSection;