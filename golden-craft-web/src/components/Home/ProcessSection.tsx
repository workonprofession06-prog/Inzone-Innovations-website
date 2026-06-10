const ProcessSection = () => {
  const processSteps = [
    {
      step: '01',
      title: 'Start Project',
      description: 'Initial consultation and project planning with detailed requirement analysis and timeline development.',
    },
    {
      step: '02',
      title: 'Craft',
      description: 'Design development with 3D visualizations, material selection, and detailed architectural planning.',
    },
    {
      step: '03',
      title: 'Execute',
      description: 'Professional execution with quality control, timely delivery, and post-completion support.',
    },
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="fade-in">
            <h2 className="heading-md mb-6 text-foreground">
              Designing Your Dream in{' '}
              <span className="text-gold">Three Simple Steps</span>
            </h2>

            <div className="space-y-8">
              {processSteps.map((step, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center">
                      <span className="text-black font-bold text-sm">
                        {step.step}
                      </span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-text-secondary leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="fade-in">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
              alt="Modern interior design process"
              className="rounded-2xl w-full h-96 object-cover shadow-large"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;