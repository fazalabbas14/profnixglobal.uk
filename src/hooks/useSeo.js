import { useEffect } from 'react';

export function useSeo({ title, description }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | Profnix Global`
      : 'Profnix Global — Multi-Asset Financial Services & Live Markets';
    document.title = fullTitle;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);
}
