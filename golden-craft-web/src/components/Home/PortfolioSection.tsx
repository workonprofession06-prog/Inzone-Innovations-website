import { Link } from 'react-router-dom';

const PortfolioSection = () => {
  // Using Unsplash images for portfolio
  const portfolioImages = [
    {
      src: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
      alt: 'Modern luxury living room design',
    },
    {
      src: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80',
      alt: 'Contemporary kitchen interior',
    },
    {
      src: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=800&q=80',
      alt: 'Elegant bedroom design',
    },
    {
      src: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
      alt: 'Modern office space',
    },
    {
      src: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
      alt: 'Luxury dining room',
    },
    {
      src: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
      alt: 'Contemporary bathroom design',
    },
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 fade-in">
          <h2 className="heading-lg text-foreground mb-4 md:mb-0">
            We've built for the best.
          </h2>
          <Link to="/projects">
            <button className="btn btn-outline">
              See more
            </button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioImages.map((image, index) => (
            <div key={index} className="fade-in group cursor-pointer">
              <div className="overflow-hidden rounded-2xl">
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
  );
};

export default PortfolioSection;