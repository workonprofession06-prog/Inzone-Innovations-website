import Layout from '@/components/Layout/Layout';
import { Link } from 'react-router-dom';

const Projects = () => {
  const stats = [
    { number: '400+', label: 'Project Complete' },
    { number: '600+', label: 'Satisfied Clients' },
    { number: '100+', label: 'Unique Styles' },
  ];

  const projects = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
      title: 'LUXURY RESIDENTIAL',
      subtitle: 'Modern Villa Design',
      description: 'Complete turnkey solution for a contemporary villa with premium finishes and smart home integration.',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80',
      title: 'COMMERCIAL OFFICE',
      subtitle: 'Corporate Headquarters',
      description: 'Sophisticated office space design with innovative workspace solutions and brand integration.',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80',
      title: 'HOSPITALITY',
      subtitle: 'Boutique Hotel',
      description: 'Luxury hotel interior design featuring elegant guest rooms and stunning common areas.',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80',
      title: 'RETAIL SPACE',
      subtitle: 'Fashion Showroom',
      description: 'Contemporary retail design with innovative display solutions and customer experience focus.',
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=600&q=80',
      title: 'RESIDENTIAL',
      subtitle: 'Penthouse Suite',
      description: 'Luxury penthouse interior with panoramic views and bespoke design elements.',
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80',
      title: 'WELLNESS CENTER',
      subtitle: 'Spa & Wellness',
      description: 'Tranquil spa design with natural materials and calming aesthetic elements.',
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section
        className="section min-h-[60vh] flex items-center relative"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-overlay"></div>
        <div className="container relative z-10">
          <div className="max-w-2xl fade-in">
            <h1 className="heading-xl text-white mb-6">PROJECTS</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Discover our portfolio of exceptional interior design projects that showcase 
              our commitment to excellence and innovation in every space we create.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Project Section */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <p className="text-gold text-sm mb-2">Perfect Partner</p>
              <h2 className="heading-lg text-gold mb-6">
                WE HAVE PRIORITY FOR CAN CREATE DREAM HOME DESIGN
              </h2>
              <p className="text-text-secondary mb-8 leading-relaxed">
                Our dedication to creating exceptional spaces drives every project we undertake. 
                We combine innovative design thinking with meticulous execution to deliver 
                results that exceed expectations.
              </p>

              <div className="stats-grid">
                {stats.map((stat, index) => (
                  <div key={index} className="stat-item">
                    <div className="stat-number">{stat.number}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="fade-in">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80"
                  alt="Modern interior design"
                  className="rounded-xl w-full h-32 object-cover"
                  loading="lazy"
                />
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=400&q=80"
                  alt="Luxury living space"
                  className="rounded-xl w-full h-32 object-cover"
                  loading="lazy"
                />
                <img
                  src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=400&q=80"
                  alt="Contemporary kitchen"
                  className="rounded-xl w-full h-32 object-cover col-span-2"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section bg-background-secondary">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Link
                key={project.id}
                to={`/project/${project.id}`}
                className="group"
              >
                <div className="card fade-in group-hover:scale-105">
                  <div className="overflow-hidden rounded-xl mb-4">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover image-hover"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-gold mb-1">
                    {project.title}
                  </h3>
                  <p className="text-sm text-foreground mb-2">
                    {project.subtitle}
                  </p>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Projects;