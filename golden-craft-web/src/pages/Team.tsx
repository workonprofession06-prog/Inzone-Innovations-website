import { useState, useRef, useEffect } from 'react';
import Layout from '@/components/Layout/Layout';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Team = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const teamMembers = [
    {
      name: 'Rajesh Kumar',
      role: 'Lead Architect',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    },
    {
      name: 'Priya Sharma',
      role: 'Interior Designer',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b0e9?auto=format&fit=crop&w=300&q=80',
    },
    {
      name: 'Amit Patel',
      role: 'Project Manager',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
    },
    {
      name: 'Sneha Gupta',
      role: 'Design Consultant',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80',
    },
    {
      name: 'Vikram Singh',
      role: 'Construction Head',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    },
    {
      name: 'Kavya Reddy',
      role: 'Quality Manager',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    },
  ];

  const staffMembers = [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    'https://images.unsplash.com/photo-1494790108755-2616b612b0e9?auto=format&fit=crop&w=150&q=80',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    'https://images.unsplash.com/photo-1494790108755-2616b612b0e9?auto=format&fit=crop&w=150&q=80',
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.max(1, staffMembers.length - 3));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.max(1, staffMembers.length - 3)) % Math.max(1, staffMembers.length - 3));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Layout>
      {/* Super Team Section */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-16 fade-in">
            <p className="text-gold text-sm mb-2">Perfect Partner</p>
            <h1 className="heading-xl text-foreground mb-6">
              <span className="font-black">Super Team</span>
            </h1>
            <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
            <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed">
              Our dedicated team of professionals brings together diverse expertise 
              and years of experience to deliver exceptional interior design solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="card text-center fade-in group">
                <div className="overflow-hidden rounded-full w-32 h-32 mx-auto mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover image-hover group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-1">
                  {member.name}
                </h3>
                <p className="text-text-secondary">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Staff Gallery */}
      <section className="section bg-background-secondary">
        <div className="container">
          <div className="text-center mb-12 fade-in">
            <p className="text-gold text-sm mb-2">Perfect Partner</p>
            <h2 className="heading-lg text-gold mb-4">
              Staff of Company
            </h2>
            <p className="text-text-secondary">
              Our skilled workforce includes experienced painters, helpers, plumbers, 
              and electricians who ensure quality execution.
            </p>
          </div>

          <div className="relative fade-in">
            {/* Carousel Container */}
            <div className="overflow-hidden">
              <div
                ref={carouselRef}
                className="flex transition-transform duration-300 ease-in-out gap-6"
                style={{
                  transform: `translateX(-${currentSlide * (100 / 4)}%)`,
                }}
              >
                {staffMembers.map((image, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 w-1/4 group cursor-pointer"
                  >
                    <div className="overflow-hidden rounded-2xl">
                      <img
                        src={image}
                        alt={`Staff member ${index + 1}`}
                        className="w-full h-48 object-cover image-hover group-hover:scale-110"
                        loading="lazy"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-gold text-black p-2 rounded-full hover:scale-110 transition-transform"
              aria-label="Previous slide"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-gold text-black p-2 rounded-full hover:scale-110 transition-transform"
              aria-label="Next slide"
            >
              <ChevronRight size={20} />
            </button>

            {/* Slide Indicators */}
            <div className="flex justify-center mt-6 gap-2">
              {Array.from({ length: Math.max(1, staffMembers.length - 3) }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    currentSlide === index ? 'bg-gold' : 'bg-text-muted'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Team;