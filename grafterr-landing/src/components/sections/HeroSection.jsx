import { useContent } from "../../hooks/useContent";
import { fetchHeroContent } from "../../services/api";
import GradientText from "../ui/GradientText";
import GradientButton from "../ui/GradientButton";
import Skeleton from "../ui/Skeleton";

const HeroSection = () => {
  const { data, loading, error, retry } = useContent(fetchHeroContent);

  if (loading) {
    return <Skeleton variant="hero" />;
  }

  if (error) {
    return (
      <section id="hero" className="hero-section section">
        <div className="container error-card">
          <p>{error}</p>
          <button type="button" className="retry-button" onClick={retry}>
            Retry
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="hero" className="hero-section section">
      <div className="container hero-section__inner">
        <div className="hero-copy">
          <h1>
            {data.headlinePrefix}
            <br />
            <GradientText>{data.headlineGradient}</GradientText>
          </h1>

          <p className="hero-copy__subheadline">{data.subheadline}</p>

          <GradientButton href={data.cta.href} text={data.cta.label} />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
