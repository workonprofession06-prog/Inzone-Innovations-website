import Layout from '@/components/Layout/Layout';
import { Link } from 'react-router-dom';

const ProjectDetail = () => {
  const projectImages = [
    {
      src: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=600&q=80',
      alt: 'Hotel exterior view',
    },
    {
      src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
      alt: 'Luxury hotel room interior',
    },
    {
      src: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80',
      alt: 'Hotel pool area',
    },
    {
      src: 'https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&w=600&q=80',
      alt: 'Banquet hall',
    },
    {
      src: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=600&q=80',
      alt: 'Hotel lobby',
    },
    {
      src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80',
      alt: 'Restaurant interior',
    },
  ];

  const portfolioShowcase = [
    {
      src: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=400&q=80',
      alt: 'Modern hotel building',
      caption: 'Contemporary Hotel Design',
    },
    {
      src: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=400&q=80',
      alt: 'Luxury resort',
      caption: 'Luxury Resort Complex',
    },
    {
      src: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=400&q=80',
      alt: 'Boutique hotel',
      caption: 'Boutique Hotel Interior',
    },
  ];

  return (
    <Layout>
      {/* Project Intro Section */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="fade-in">
              <p className="text-gold text-sm mb-2">Perfect Partner</p>
              <h1 className="heading-lg text-gold mb-6">
                Grand Mercure Mysore
              </h1>
              
              <p className="text-text-secondary mb-8 leading-relaxed">
                A comprehensive hospitality project featuring luxury accommodations with 
                premium POP ceiling designs, sophisticated gypsum work, custom furniture 
                installations, and professional painting finishes throughout the property.
              </p>

              <div className="space-y-4 mb-8">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Scope</h3>
                  <p className="text-text-secondary text-sm">
                    Complete interior design and execution for 120+ rooms, lobby, 
                    restaurant, and recreational facilities.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Achievements</h3>
                  <p className="text-text-secondary text-sm">
                    Delivered on time with 98% client satisfaction and recognized 
                    for design excellence in hospitality category.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Image Collage */}
            <div className="fade-in">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=400&q=80"
                  alt="Hotel exterior"
                  className="rounded-xl w-full h-40 object-cover"
                  loading="lazy"
                />
                <img
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80"
                  alt="Hotel room interior"
                  className="rounded-xl w-full h-40 object-cover"
                  loading="lazy"
                />
                <img
                  src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=400&q=80"
                  alt="Hotel pool"
                  className="rounded-xl w-full h-40 object-cover"
                  loading="lazy"
                />
                <img
                  src="https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&w=400&q=80"
                  alt="Banquet hall"
                  className="rounded-xl w-full h-40 object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Gallery */}
      <section className="section bg-background-secondary">
        <div className="container">
          <div className="text-center mb-12 fade-in">
            <h2 className="heading-md text-foreground mb-4">Project Gallery</h2>
            <p className="text-text-secondary">
              Explore the detailed execution and design elements of this luxury hotel project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectImages.map((image, index) => (
              <div key={index} className="fade-in group cursor-pointer">
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-64 object-cover image-hover group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Showcase */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-12 fade-in">
            <p className="text-gold text-sm mb-2">Our Portfolio</p>
            <h2 className="heading-lg text-foreground mb-4">
              Take a Glimpse of{' '}
              <span className="text-gold">What We Deliver</span>
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Each project represents our commitment to excellence and innovation 
              in hospitality design and construction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {portfolioShowcase.map((item, index) => (
              <div key={index} className="fade-in text-center">
                <div className="overflow-hidden rounded-xl mb-4">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-48 object-cover image-hover"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-semibold text-foreground">
                  {item.caption}
                </h3>
              </div>
            ))}
          </div>

          <div className="text-center fade-in">
            <Link to="/projects">
              <button className="btn btn-gold">
                View all Projects
              </button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProjectDetail;