import React from 'react';
import { Link } from 'react-router-dom';
import './LegalPage.css';

export default function LegalLayout({ title, updated, children }) {
  return (
    <div className="legal-page">
      <header className="legal-header">
        <div className="legal-header-inner">
          <Link className="legal-brand" to="/">Aurum PDF Toolkit</Link>
          <nav className="legal-nav" aria-label="Legal navigation">
            <Link to="/">Tools</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/privacy-policy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </nav>
        </div>
      </header>
      <main className="legal-main">
        <article className="legal-card">
          <h1>{title}</h1>
          {updated && <p className="legal-muted">Last updated: {updated}</p>}
          {children}
        </article>
      </main>
      <footer className="legal-footer">© {new Date().getFullYear()} Growviaa · Aurum PDF Toolkit</footer>
    </div>
  );
}
