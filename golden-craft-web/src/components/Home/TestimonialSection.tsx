import { Star } from 'lucide-react';

const TestimonialSection = () => {
  const testimonials = [
    {
      rating: 5,
      feedback: "Exceptional work and attention to detail. The team transformed our space beyond our expectations with remarkable craftsmanship and professional service.",
      client: {
        name: "John Doe",
        role: "Art Director",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80"
      }
    },
    {
      rating: 5,
      feedback: "Outstanding interior design services with innovative solutions. They delivered a luxury space that perfectly reflects our brand and exceeds industry standards.",
      client: {
        name: "Sarah Johnson",
        role: "CEO",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b0e9?auto=format&fit=crop&w=150&q=80"
      }
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={16}
        className={index < rating ? 'fill-gold text-gold' : 'text-text-muted'}
      />
    ));
  };

  return (
    <section className="section bg-background-secondary">
      <div className="container">
        <div className="text-center mb-16 fade-in">
          <h2 className="heading-lg text-foreground mb-4">
            Our Testimonial From{' '}
            <span className="text-gold">Best Clients</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card fade-in">
              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {renderStars(testimonial.rating)}
              </div>

              {/* Feedback */}
              <p className="text-text-secondary mb-6 leading-relaxed italic">
                "{testimonial.feedback}"
              </p>

              {/* Client Info */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.client.image}
                  alt={testimonial.client.name}
                  className="w-12 h-12 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <h4 className="font-semibold text-foreground">
                    {testimonial.client.name}
                  </h4>
                  <p className="text-text-muted text-sm">
                    {testimonial.client.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;