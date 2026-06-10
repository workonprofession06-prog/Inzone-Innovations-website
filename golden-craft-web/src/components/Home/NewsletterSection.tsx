import { useState } from 'react';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Newsletter subscription:', email);
    setEmail('');
    // Add toast notification here if needed
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center fade-in">
          <h2 className="heading-lg text-foreground mb-4">
            Subscribe to Our Newsletter for{' '}
            <span className="text-gold">Design Insights</span>
          </h2>
          
          <p className="text-text-secondary mb-8 leading-relaxed">
            Be the first to discover trends, get design tips, and stay updated 
            with our latest projects and innovations in interior design.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-full bg-input border border-border text-foreground placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-gold"
              required
            />
            <button
              type="submit"
              className="btn btn-gold px-8"
            >
              Subscribe
            </button>
          </form>

          <p className="text-text-muted text-sm mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;