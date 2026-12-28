import React, { useState, useEffect, lazy, Suspense } from 'react';
import './App.css';
const Page1 = lazy(() => import('./page1.jsx'));
const Page2 = lazy(() => import('./page2.jsx'));
const Page3 = lazy(() => import('./page3.jsx'));
const Page4 = lazy(() => import('./page4.jsx'));
const Page5 = lazy(() => import('./page5.jsx'));
const Page6 = lazy(() => import('./page6.jsx'));
import Resume from './Resume.jsx';
import Contact from './Contact.jsx';
import Footer from './Footer.jsx';
import WebsitesPortfolio from './WebsitesPortfolio.jsx';
import ModelsPortfolio from './ModelsPortfolio.jsx';
import MusicPortfolio from './MusicPortfolio.jsx';

const pageMetadata = {
  home: {
    title: 'Blaunx | Promise Siafwiyo - Web Developer & 3D Artist',
    description: 'Explore the portfolio of Promise Siafwiyo (Blaunx), featuring web development, programming, 3D modelling, animation, and digital creativity.',
  },
  websites: {
    title: 'Web Development & Programming Portfolio | Blaunx',
    description: 'Explore web applications and programming projects by Promise Siafwiyo, including responsive websites, software, and digital tools.',
  },
  models: {
    title: '3D Modelling & CGI Portfolio | Blaunx',
    description: 'Explore 3D modelling and CGI artwork by Promise Siafwiyo, including digital renders, creative models, and visual projects.',
  },
  music: {
    title: 'Music Production Portfolio | Blaunx',
    description: 'Listen to music and production work by Promise Siafwiyo, including original beats, tracks, and creative audio projects.',
  },
};

function App() {
  const getInitialRoute = () => {
    const hash = window.location.hash;
    if (hash === '#/websites' || hash === '#/all-websites') return 'websites';
    if (hash === '#/3d-models' || hash === '#/models' || hash === '#/3d-art') return 'models';
    if (hash === '#/music' || hash === '#/music-portfolio') return 'music';
    return 'home';
  };

  const [currentRoute, setCurrentRoute] = useState(getInitialRoute);

  useEffect(() => {
    const metadata = pageMetadata[currentRoute];
    document.title = metadata.title;

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute('content', metadata.description);
    }

    const socialTitle = document.querySelector('meta[property="og:title"]');
    if (socialTitle) {
      socialTitle.setAttribute('content', metadata.title);
    }

    const socialDescription = document.querySelector('meta[property="og:description"]');
    if (socialDescription) {
      socialDescription.setAttribute('content', metadata.description);
    }

    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) {
      twitterTitle.setAttribute('content', metadata.title);
    }

    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescription) {
      twitterDescription.setAttribute('content', metadata.description);
    }
  }, [currentRoute]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#/websites' || hash === '#/all-websites') {
        setCurrentRoute('websites');
        window.scrollTo(0, 0);
      } else if (hash === '#/3d-models' || hash === '#/models' || hash === '#/3d-art') {
        setCurrentRoute('models');
        window.scrollTo(0, 0);
      } else if (hash === '#/music' || hash === '#/music-portfolio') {
        setCurrentRoute('music');
        window.scrollTo(0, 0);
      } else {
        setCurrentRoute('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openWebsitesPage = () => {
    window.location.hash = '#/websites';
    setCurrentRoute('websites');
    window.scrollTo(0, 0);
  };

  const openModelsPage = () => {
    window.location.hash = '#/3d-models';
    setCurrentRoute('models');
    window.scrollTo(0, 0);
  };

  const openMusicPage = () => {
    window.location.hash = '#/music';
    setCurrentRoute('music');
    window.scrollTo(0, 0);
  };

  const backToMainPortfolioFromWebsites = () => {
    window.location.hash = '#page3';
    setCurrentRoute('home');
    setTimeout(() => {
      const page3Element = document.getElementById('page3');
      if (page3Element) {
        page3Element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const backToMainPortfolioFromModels = () => {
    window.location.hash = '#page5';
    setCurrentRoute('home');
    setTimeout(() => {
      const page5Element = document.getElementById('page5');
      if (page5Element) {
        page5Element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const backToMainPortfolioFromMusic = () => {
    window.location.hash = '#page6';
    setCurrentRoute('home');
    setTimeout(() => {
      const page6Element = document.getElementById('page6');
      if (page6Element) {
        page6Element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  if (currentRoute === 'websites') {
    return <WebsitesPortfolio onBack={backToMainPortfolioFromWebsites} />;
  }

  if (currentRoute === 'models') {
    return <ModelsPortfolio onBack={backToMainPortfolioFromModels} />;
  }

  if (currentRoute === 'music') {
    return <MusicPortfolio onBack={backToMainPortfolioFromMusic} />;
  }

  return (
  <Suspense fallback={<div>Loading...</div>}>
    <Page1/>
    <Page4/>
    <Page2/>
    <Page3 onOpenWebsites={openWebsitesPage}/>
    <Page5 onOpenModels={openModelsPage}/>
    <Page6 onOpenMusic={openMusicPage}/>
    <Resume/>
    <Contact/>
    <Footer/>
  </Suspense>
);
}

export default App
