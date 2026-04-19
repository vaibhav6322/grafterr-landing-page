import { useContent } from "./hooks/useContent";
import { fetchNavigation } from "./services/api";
import HeroSection from "./components/sections/HeroSection";
import FeaturesSection from "./components/sections/FeaturesSection";

const App = () => {
  const { data, loading } = useContent(fetchNavigation);

  return (
    <div className="page-shell">
      <header className="site-header">
        <div className="container site-header__inner">
          <a className="brand" href="#hero" aria-label={data?.logo.alt ?? "Grafterr"}>
            <img src={data?.logo.src ?? "/favicon.svg"} alt="" aria-hidden="true" />
            <span>{data?.logo.wordmark ?? "Grafterr"}</span>
          </a>

          <nav className="site-nav" aria-label="Primary">
            {loading ? (
              <div className="nav-skeleton" />
            ) : (
              <>
                {data.links.map((link) => (
                  <a key={link.label} href={link.href}>
                    {link.label}
                  </a>
                ))}
                <a className="site-nav__cta" href={data.cta.href}>
                  {data.cta.label}
                </a>
              </>
            )}
          </nav>
        </div>
      </header>

      <main>
        <HeroSection />
        <FeaturesSection />
      </main>
    </div>
  );
};

export default App;
