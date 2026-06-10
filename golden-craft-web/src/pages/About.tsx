import Layout from '@/components/Layout/Layout';

const About = () => {
  const services = {
    interiors: [
      'Interior Finishes',
      'Woodwork & Joinery',
      'Civil and Interior Work',
      'Gypsum Partitions',
    ],
    mep: [
      'Fire Fighting',
      'Plumbing',
      'Air Conditioning',
      'Electrical',
    ],
    technology: [
      'Information Technology',
      'Networking',
      'Audio & Visual',
      'Data Cables',
    ],
  };

  const processSteps = [
    'We start with construction and designing that matches your vision and requirements.',
    'We include planning, furniture selection, and interior design for complete solutions.',
    'We provide cost and time estimates upfront for complete transparency.',
    'We minimize hassle and save time for clients through streamlined processes.',
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section
        className="section min-h-[60vh] flex items-center relative"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-overlay"></div>
        <div className="container relative z-10">
          <div className="max-w-2xl text-center mx-auto fade-in">
            <p className="text-gold text-lg mb-4">Turning Spaces into Success</p>
            <h1 className="heading-xl text-white mb-6">
              Your Turnkey partner for{' '}
              <span className="text-gold">Commercial Fit-outs</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Turnkey Approach */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <h2 className="heading-md mb-6 text-foreground">
                Turnkey interior approach?
              </h2>
              <p className="text-text-secondary mb-6 leading-relaxed">
                Our turnkey approach provides you with a single point of contact for all your 
                interior design and construction needs, ensuring seamless project delivery.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-gold rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-text-secondary">
                    Reducing the risks involved in multiple vendor dealings.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-gold rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-text-secondary">
                    Reducing stress and involvement of different people in the project.
                  </span>
                </li>
              </ul>
            </div>

            <div className="fade-in grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80"
                alt="Modern office interior"
                className="rounded-xl w-full h-48 object-cover"
                loading="lazy"
              />
              <img
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=400&q=80"
                alt="Contemporary workspace"
                className="rounded-xl w-full h-48 object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="section bg-background-secondary">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center fade-in">
            <h2 className="heading-lg text-gold mb-4">
              Livizone – Your Trusted Turnkey Interior Solutions Provider
            </h2>
            <p className="text-xl text-foreground mb-6">
              Trust Our Unparalleled Expertise
            </p>
            <p className="text-text-secondary mb-8 leading-relaxed">
              We specialize in turnkey interior solutions across Delhi-NCR, delivering 
              comprehensive design and construction services that transform commercial spaces 
              into inspiring environments.
            </p>
            
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              The Coolest Offices in Town
            </h3>
            <p className="text-text-secondary leading-relaxed">
              Our design expertise and flawless execution provide clients with complete 
              assurance and exceptional results that exceed expectations.
            </p>
          </div>
        </div>
      </section>

      {/* Why Hire Us */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <img
                src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=800&q=80"
                alt="Modern interior ceiling design"
                className="rounded-2xl w-full h-96 object-cover shadow-large"
                loading="lazy"
              />
            </div>

            <div className="fade-in">
              <h2 className="heading-md mb-6 text-foreground">
                Why hire <span className="text-gold">livizone?</span>
              </h2>
              <p className="text-text-secondary mb-8 leading-relaxed">
                The main reasons being our commitment to excellence and client satisfaction.
              </p>

              <div className="space-y-6">
                <div className="card bg-card-hover">
                  <h3 className="text-xl font-semibold text-gold mb-2">
                    Efficiency
                  </h3>
                  <p className="text-text-secondary">
                    Faster completion compared to multiple vendors through our 
                    streamlined processes and integrated team approach.
                  </p>
                </div>

                <div className="card bg-card-hover">
                  <h3 className="text-xl font-semibold text-gold mb-2">
                    Economical
                  </h3>
                  <p className="text-text-secondary">
                    One supplier equals easy budget tracking and efficient cost 
                    management throughout the project lifecycle.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-background-secondary">
        <div className="container">
          <div className="max-w-4xl mx-auto fade-in">
            <h2 className="heading-lg text-foreground mb-4 text-center">
              Our <span className="text-gold">Transparent Process</span>
            </h2>
            <p className="text-text-secondary text-center mb-12">
              We believe in complete transparency throughout the project lifecycle.
            </p>

            <div className="space-y-6">
              {processSteps.map((step, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-gradient-gold flex items-center justify-center">
                      <span className="text-black font-bold text-sm">
                        {index + 1}
                      </span>
                    </div>
                  </div>
                  <p className="text-text-secondary leading-relaxed pt-1">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-16 fade-in">
            <h2 className="heading-lg text-gold mb-4">
              Our turnkey interior design services include the following:
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="card fade-in">
              <h3 className="text-xl font-semibold text-gold mb-4">Interiors</h3>
              <ul className="space-y-2">
                {services.interiors.map((service, index) => (
                  <li key={index} className="text-text-secondary">
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card fade-in">
              <h3 className="text-xl font-semibold text-gold mb-4">MEP</h3>
              <ul className="space-y-2">
                {services.mep.map((service, index) => (
                  <li key={index} className="text-text-secondary">
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card fade-in">
              <h3 className="text-xl font-semibold text-gold mb-4">IT & Technology</h3>
              <ul className="space-y-2">
                {services.technology.map((service, index) => (
                  <li key={index} className="text-text-secondary">
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 fade-in">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=400&q=80"
              alt="Interior design showcase"
              className="rounded-xl w-full h-48 object-cover"
              loading="lazy"
            />
            <img
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80"
              alt="Modern workspace"
              className="rounded-xl w-full h-48 object-cover"
              loading="lazy"
            />
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80"
              alt="Contemporary office"
              className="rounded-xl w-full h-48 object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;