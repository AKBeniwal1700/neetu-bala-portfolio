import { Download, ExternalLink, Mail, MapPin, Phone, Printer } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { FadeInSection } from './FadeInSection';

export function Contact() {
  const { contact, resume } = portfolioData;

  return (
    <section id="contact" className="section">
      <div className="container">
        <FadeInSection>
          <div className="contact__wrapper">
            <div className="contact__intro">
              <p className="section-label">{contact.label}</p>
              <h2 className="section-title">{contact.heading}</h2>
              <p className="section-subtitle">{contact.description}</p>

              <div className="contact__cta-row">
                {contact.email ? (
                  <a href={`mailto:${contact.email}`} className="btn btn-primary">
                    <Mail size={17} aria-hidden="true" />
                    <span>Send Email</span>
                  </a>
                ) : null}

                {resume.available ? (
                  <a
                    href={resume.path}
                    download={resume.downloadFilename}
                    className="btn btn-secondary"
                  >
                    <Download size={17} aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="btn btn-secondary"
                  >
                    <Printer size={17} aria-hidden="true" />
                    <span>Print / Save CV</span>
                  </button>
                )}
              </div>
            </div>

            <div className="contact__card">
              <h3 className="contact__card-title">Contact Details</h3>

              <div className="contact__details">
                <div className="contact__detail-item">
                  <span className="contact__detail-icon" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <span className="contact__detail-label">Location</span>
                    <p className="contact__detail-value">{contact.location}</p>
                  </div>
                </div>

                <div className="contact__detail-item">
                  <span className="contact__detail-icon" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <div>
                    <span className="contact__detail-label">Email</span>
                    {contact.email ? (
                      <a href={`mailto:${contact.email}`} className="contact__detail-link">
                        {contact.email}
                      </a>
                    ) : (
                      <p className="contact__detail-placeholder">
                        Add email in src/data/portfolioData.ts
                      </p>
                    )}
                  </div>
                </div>

                <div className="contact__detail-item">
                  <span className="contact__detail-icon" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <div>
                    <span className="contact__detail-label">Phone</span>
                    {contact.phone ? (
                      <a href={`tel:${contact.phone}`} className="contact__detail-link">
                        {contact.phone}
                      </a>
                    ) : (
                      <p className="contact__detail-placeholder">
                        Add phone number in src/data/portfolioData.ts
                      </p>
                    )}
                  </div>
                </div>

                {contact.linkedin && (
                  <div className="contact__detail-item">
                    <span className="contact__detail-icon" aria-hidden="true">
                      <ExternalLink size={18} />
                    </span>
                    <div>
                      <span className="contact__detail-label">LinkedIn</span>
                      <a
                        href={contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact__detail-link"
                      >
                        View Profile
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
