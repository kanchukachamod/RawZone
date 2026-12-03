import { useEffect, useRef } from 'react';
import siteMarkup from './content.html?raw';
import './styles/main.scss';

// React mounts the existing RAW ZONE page, then initializes its interactions.
export default function App() {
  const pageRef = useRef(null);

  useEffect(() => {
    let isActive = true;

    pageRef.current.innerHTML = siteMarkup;

    // Load the interaction code only after the page markup exists in the DOM.
    import('./site.js').then(({ initSite }) => {
      if (isActive) initSite();
    });

    return () => {
      isActive = false;
    };
  }, []);

  return <main ref={pageRef} />;
}
