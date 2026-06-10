import teamWorkersImage from '@/assets/team-workers.jpg';

const AboutSection = () => {
  const stats = [
    { number: '1,100+', label: 'Projects Delivered' },
    { number: '230+', label: 'Projects Delivered' },
    { number: '25%', label: 'Faster TAT' },
    { number: '86%', label: 'On-Time Delivery' },
  ];

  return (
    <section className="section bg-background-secondary">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="fade-in">
            <img
              src={teamWorkersImage}
              alt="Professional construction team"
              className="rounded-2xl w-full h-96 object-cover shadow-large"
            />
          </div>

          {/* Right Content */}
          <div className="fade-in">
            <h2 className="heading-md mb-6 text-foreground">
              What makes us different?
            </h2>
            
            <p className="text-text-secondary mb-8 leading-relaxed">
              Our digital-first approach combines innovative design thinking with 
              world-class craftsmanship. We prioritize client satisfaction and deliver 
              exceptional quality through precision-focused execution and cutting-edge 
              modern vision.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold text-gold mb-1">
                    {stat.number}
                  </div>
                  <div className="text-text-secondary text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Highlight Box */}
            <div className="card bg-card-hover border border-gold/20">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-text-secondary mb-1">
                    Started in 2024 • 50+ Clients
                  </p>
                  <p className="font-medium text-foreground">
                    Building Excellence Since Day One
                  </p>
                </div>
                <button className="btn btn-gold">
                  Know More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;