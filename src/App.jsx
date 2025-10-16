import React from 'react';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky bg-white/95 border-b border-slate-200">
        <div className="container flex items-center justify-between py-4">
          <div>
            <div className="text-2xl font-bold text-brandBlue leading-none">Foreleads</div>
            <div className="text-sm text-slate-600">Leadership Consulting LLC</div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-700">
            <a href="#services" className="hover:text-brandBlue">Services</a>
            <a href="#programs" className="hover:text-brandBlue">Programs</a>
            <a href="#youtube" className="hover:text-brandBlue">YouTube</a>
            <a href="#contact" className="hover:text-brandBlue">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <div className="bg-brandGray">
        <div className="container section">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Practical leadership for complex organizations.</h1>
          <p className="mt-3 text-slate-600 max-w-2xl">IT leadership consulting, government leadership development, and organizational transformation & change management.</p>
        </div>
      </div>

      {/* Services */}
      <section id="services" className="section">
        <div className="container">
          <h2 className="text-xl font-semibold text-slate-900">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-4">
            <div className="card p-5">
              <h3 className="font-semibold">IT Leadership Consulting</h3>
              <p className="mt-2 text-sm text-slate-600">Advisory and hands-on leadership for CIOs/CTOs and IT teams.</p>
            </div>
            <div className="card p-5">
              <h3 className="font-semibold">Government Leadership Development</h3>
              <p className="mt-2 text-sm text-slate-600">Programs tailored for public sector leaders and agencies.</p>
            </div>
            <div className="card p-5">
              <h3 className="font-semibold">Org Transformation & Change</h3>
              <p className="mt-2 text-sm text-slate-600">Strategy, execution, and coaching through large-scale change.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Programs & Workshops */}
      <section id="programs" className="section bg-brandGray">
        <div className="container">
          <h2 className="text-xl font-semibold text-slate-900">Programs & Workshops</h2>
          <p className="mt-2 text-slate-600">Enroll in our leadership programs below:</p>
          <div className="mt-5 grid sm:grid-cols-2 gap-4">
            <a href="https://buy.stripe.com/aFaeVf2Np46065EgAxdQQ00" target="_blank" rel="noopener noreferrer" className="btn btn-primary text-center">
              Leading Through Transformation – $499
            </a>
            <a href="https://buy.stripe.com/bJeaEZ4Vx6e8alUespdQQ01" target="_blank" rel="noopener noreferrer" className="btn btn-primary text-center">
              The IT Leadership Edge – $399
            </a>
          </div>
        </div>
      </section>

      {/* YouTube */}
      <section id="youtube" className="section">
        <div className="container">
          <h2 className="text-xl font-semibold text-slate-900">Watch Our Latest Leadership Insights</h2>
          <div className="mt-4 rounded-lg border border-slate-200 overflow-hidden">
            <iframe
              className="w-full"
              style={{ height: '360px' }}
              src="https://www.youtube.com/embed?listType=user_uploads&list=UC1-u3BMPZFEjUX-NYmUjegA"
              title="Foreleads Leadership Consulting YouTube Channel"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          <a href="https://www.youtube.com/@ForeleadsLeadershipConsulting" target="_blank" rel="noopener noreferrer" className="link mt-3 inline-block">
            Visit our YouTube Channel →
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section bg-brandGray">
        <div className="container">
          <h2 className="text-xl font-semibold text-slate-900">Contact</h2>
          <p className="mt-2 text-slate-600">
            Email: <a href="mailto:foretechleaders@gmail.com" className="link">foretechleaders@gmail.com</a>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-6">
        <div className="container text-sm text-slate-500">© {new Date().getFullYear()} Foreleads Leadership Consulting LLC</div>
      </footer>
    </div>
  );
}
