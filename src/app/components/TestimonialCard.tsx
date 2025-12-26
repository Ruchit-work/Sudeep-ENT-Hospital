'use client';

import { useState } from 'react';

interface TestimonialCardProps {
  text: string;
  author: string;
  initials: string;
  maxLength?: number;
  googleMapsUrl?: string;
}

export default function TestimonialCard({ 
  text, 
  author, 
  initials, 
  maxLength = 120,
  googleMapsUrl = 'https://www.google.com/maps/place/Sudeep+E.N.T+Hospital/@21.116119,73.103324,14z/data=!4m6!3m5!1s0x3be067cf96c2564b:0x8ff409b0cfda0f5b!8m2!3d21.1161188!4d73.1033236!16s%2Fg%2F11h3mkxyq8?hl=en&entry=ttu'
}: TestimonialCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const shouldTruncate = text.length > maxLength;
  const displayText = isExpanded || !shouldTruncate ? text : `${text.substring(0, maxLength)}...`;

  return (
    <div className="testimonial-item" style={{ 
      backgroundColor: '#fff', 
      borderRadius: '15px', 
      padding: '40px 35px', 
      boxShadow: '0 5px 30px rgba(0,0,0,0.08)',
      height: '380px',
      minHeight: '380px',
      maxHeight: '380px',
      display: 'flex',
      flexDirection: 'column',
      transition: 'all 0.3s ease',
      border: '1px solid #f0f0f0'
    }}>
      <div className="testimonial__content" style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div style={{ marginBottom: '25px', fontSize: '24px', color: '#ffc107' }}>
          <i className="fas fa-star"></i>
          <i className="fas fa-star"></i>
          <i className="fas fa-star"></i>
          <i className="fas fa-star"></i>
          <i className="fas fa-star"></i>
        </div>
        <div style={{ marginBottom: '20px', fontSize: '16px', color: '#0e204d', lineHeight: '1.8', flex: 1, overflow: 'hidden' }}>
          <i className="icon-quote" style={{ fontSize: '40px', color: '#21cdc0', opacity: 0.2, display: 'block', marginBottom: '15px' }}></i>
          <p className="testimonial__desc" style={{ margin: 0, fontStyle: 'italic', color: '#4a5568', marginBottom: shouldTruncate && !isExpanded ? '10px' : '0' }}>
            {displayText}
          </p>
          {shouldTruncate && !isExpanded && (
            <a 
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#21cdc0',
                fontSize: '14px',
                fontWeight: 600,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                marginTop: '10px',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#0e204d'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#21cdc0'}
            >
              Read More
              <i className="icon-arrow-right" style={{ fontSize: '12px' }}></i>
            </a>
          )}
        </div>
        <div className="testimonial__meta" style={{ 
          paddingTop: '20px', 
          borderTop: '1px solid #e7ebef',
          display: 'flex',
          alignItems: 'center',
          gap: '15px',
          flexShrink: 0
        }}>
          <div style={{ 
            width: '60px', 
            height: '60px', 
            borderRadius: '50%', 
            backgroundColor: '#21cdc0', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            color: '#fff',
            fontSize: '24px',
            fontWeight: 700,
            flexShrink: 0
          }}>{initials}</div>
          <div style={{ flex: 1 }}>
            <h4 className="testimonial__meta-title" style={{ fontSize: '18px', fontWeight: 700, color: '#0e204d', marginBottom: '5px' }}>{author}</h4>
            <p className="testimonial__meta-desc" style={{ fontSize: '14px', color: '#21cdc0', margin: 0, display: 'flex', alignItems: 'center', gap: '5px' }}>
              <i className="fab fa-google" style={{ fontSize: '16px' }}></i>
              Google Review
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

