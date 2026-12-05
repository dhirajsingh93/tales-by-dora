import { useEffect } from 'react';

export default function SEOHead({ title, description }) {
  useEffect(() => {
    const fullTitle = title 
      ? `${title} | TalesByDora — Luxury Bespoke Travel` 
      : 'TalesByDora — Luxury Travel & Bespoke Journeys';
    
    document.title = fullTitle;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription && description) {
      metaDescription.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
}

