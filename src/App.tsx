import { useState, useEffect } from 'react';
import { BIKES_CATALOG, BikeModel, Language } from './data/dealership';
import { Navbar, PageRoute } from './components/Navbar';
import { HeroCarousel } from './components/HeroCarousel';
import { HomeHighlights } from './components/HomeHighlights';
import { ProductsSection } from './components/ProductsSection';
import { SpotlightSection } from './components/SpotlightSection';
import { ServicesOffersSection } from './components/ServicesOffersSection';
import { AboutUsSection } from './components/AboutUsSection';
import { GalleryTeamSection } from './components/GalleryTeamSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ArticlesSection } from './components/ArticlesSection';
import { LocationFooter } from './components/LocationFooter';
import { ContactEnquirySection } from './components/ContactEnquirySection';
import { CompareModal } from './components/CompareModal';
import { EnquireModal } from './components/EnquireModal';
import { TermsOfUsePage } from './components/TermsOfUsePage';
import { EmiBookingHub } from './components/EmiBookingHub';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'products',
  'offers',
  'about',
  'reviews',
  'articles',
  'gallery',
  'contact',
  'enquiry',
  'terms-of-use',
];

function getRouteFromHash(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (VALID_ROUTES.includes(raw as PageRoute)) {
    return raw as PageRoute;
  }
  return 'home';
}

export function App() {
  const [lang, setLang] = useState<Language>('en');
  const [selectedModel, setSelectedModel] = useState<string>('');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isEnquireModalOpen, setIsEnquireModalOpen] = useState(false);
  const [isLoadingPage, setIsLoadingPage] = useState(true);
  const [currentPage, setCurrentPage] = useState<PageRoute>(getRouteFromHash);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoadingPage(false), 450);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  function navigateTo(page: PageRoute) {
    window.location.hash = page === 'home' ? '#/' : `#/${page}`;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleOpenProductEnquiry(modelName: string) {
    setSelectedModel(modelName);
    setIsEnquireModalOpen(true);
  }

  function toggleLang() {
    setLang((prev) => (prev === 'en' ? 'hi' : 'en'));
  }

  function handleToggleCompare(bike: BikeModel) {
    setCompareIds((prev) => {
      if (prev.includes(bike.id)) {
        return prev.filter((id) => id !== bike.id);
      }
      if (prev.length >= 2) {
        return [prev[1], bike.id];
      }
      return [...prev, bike.id];
    });
  }

  const compareModels = BIKES_CATALOG.filter((b) => compareIds.includes(b.id));

  function renderPage() {
    switch (currentPage) {
      case 'products':
        return (
          <>
            <ProductsSection
              lang={lang}
              onSelectModel={handleOpenProductEnquiry}
              compareIds={compareIds}
              onToggleCompare={handleToggleCompare}
              onOpenCompare={() => setIsCompareOpen(true)}
            />
            <SpotlightSection lang={lang} onBookModel={handleOpenProductEnquiry} />
          </>
        );
      case 'offers':
        return (
          <ServicesOffersSection
            lang={lang}
            onOpenEnquiry={(model) => handleOpenProductEnquiry(model ?? '')}
          />
        );
      case 'about':
        return (
          <>
            <AboutUsSection lang={lang} />
            <GalleryTeamSection lang={lang} />
          </>
        );
      case 'reviews':
        return <ReviewsSection lang={lang} />;
      case 'articles':
        return <ArticlesSection lang={lang} />;
      case 'gallery':
        return <GalleryTeamSection lang={lang} />;
      case 'contact':
        return <ContactEnquirySection lang={lang} />;
      case 'enquiry':
        return (
          <>
            <HeroCarousel
              lang={lang}
              selectedModel={selectedModel}
              onQuickSelectModel={setSelectedModel}
              onOpenTerms={() => navigateTo('terms-of-use')}
              onNavigate={navigateTo}
            />
            <EmiBookingHub lang={lang} selectedModel={selectedModel} />
          </>
        );
      case 'terms-of-use':
        return <TermsOfUsePage lang={lang} onBackHome={() => navigateTo('home')} />;
      case 'home':
      default:
        return (
          <>
            <HeroCarousel
              lang={lang}
              selectedModel={selectedModel}
              isHomePage
              onQuickSelectModel={setSelectedModel}
              onOpenTerms={() => navigateTo('terms-of-use')}
              onNavigate={navigateTo}
            />
            <ServicesOffersSection
              lang={lang}
              showOnlyOffers
              onOpenEnquiry={(model) => handleOpenProductEnquiry(model ?? '')}
            />
            <HomeHighlights lang={lang} onNavigate={navigateTo} />
            <SpotlightSection lang={lang} onBookModel={handleOpenProductEnquiry} />
            <ProductsSection
              lang={lang}
              onSelectModel={handleOpenProductEnquiry}
              compareIds={compareIds}
              onToggleCompare={handleToggleCompare}
              onOpenCompare={() => setIsCompareOpen(true)}
              maxItems={8}
              onViewAll={() => navigateTo('products')}
            />
          </>
        );
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Brief Hero Branded Page Loader */}
      {isLoadingPage && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center gap-4 transition-opacity duration-300"
        >
          <img
            src="/images/hero-horizontal-logo.png"
            alt="Hero MotoCorp"
            className="h-10 w-auto object-contain animate-pulse"
          />
          <div className="w-40 h-1 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full w-2/3 bg-[#EE2326] rounded-full animate-pulse" />
          </div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
            Shri Sai Motors • Mahuadih
          </p>
        </div>
      )}

      <Navbar
        lang={lang}
        currentPage={currentPage}
        onNavigate={navigateTo}
        onToggleLang={toggleLang}
        onOpenBookRide={() => handleOpenProductEnquiry('')}
      />

      <main className="flex-1">
        {renderPage()}
        <LocationFooter
          lang={lang}
          onNavigate={navigateTo}
          onOpenTerms={() => navigateTo('terms-of-use')}
        />
      </main>

      {isCompareOpen && (
        <CompareModal
          lang={lang}
          models={compareModels}
          onClose={() => setIsCompareOpen(false)}
          onRemove={(id) => setCompareIds((prev) => prev.filter((item) => item !== id))}
        />
      )}

      <EnquireModal
        lang={lang}
        isOpen={isEnquireModalOpen}
        initialProduct={selectedModel}
        onClose={() => setIsEnquireModalOpen(false)}
        onOpenTerms={() => navigateTo('terms-of-use')}
      />
    </div>
  );
}

export default App;
