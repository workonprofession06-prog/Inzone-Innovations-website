import heroImage1 from '@/assets/hero-interior-1.jpg';
import heroImage2 from '@/assets/hero-interior-2.jpg';

const HeroSection = () => {
  const stats = [
    { number: '400+', label: 'Project Demote' },
    { number: '600+', label: 'Satisfied Clients' },
    { number: '100+', label: 'Unique Styles' },
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="fade-in">
            <h1 className="heading-xl mb-6">
              <span className="text-foreground">THE JOB IS THE</span>{' '}
              <span className="text-gold">BOSS®</span>
            </h1>
            
            <p className="text-text-secondary text-lg mb-8 leading-relaxed">
              Step into a space where the art of Interior Design meets world-class 
              craftsmanship to bring timeless elegance and cutting-edge modern vision alive.
            </p>

            <button className="btn btn-gold mb-12">
              View Projects
            </button>

            {/* Stats */}
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Images */}
          <div className="fade-in relative">
            <div className="relative">
              <img
                src={heroImage1}
                alt="Modern luxury interior living room"
                className="rounded-2xl w-full h-80 object-cover shadow-large"
              />
              <img
                src={heroImage2}
                alt="Stylish interior bedroom design"
                className="rounded-2xl w-3/4 h-64 object-cover shadow-large absolute -bottom-8 -left-8 border-4 border-background"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;