import { useContent } from "../../hooks/useContent";
import { fetchFeaturesContent } from "../../services/api";
import ProductCard from "../ui/ProductCard";
import Carousel from "../ui/Carousel";
import Skeleton from "../ui/Skeleton";

const FeaturesSection = () => {
  const { data, loading, error, retry } = useContent(fetchFeaturesContent);

  if (loading) {
    return <Skeleton variant="features" />;
  }

  if (error) {
    return (
      <section id="features" className="features-section section">
        <div className="container error-card">
          <p>{error}</p>
          <button type="button" className="retry-button" onClick={retry}>
            Retry
          </button>
        </div>
      </section>
    );
  }

  const items = data.products.map((product) => (
    <ProductCard key={product.title} product={product} />
  ));

  return (
    <section id="features" className="features-section section">
      <div className="container">
        <div className="section-heading">
          <span className="section-heading__shape section-heading__shape--left" aria-hidden="true" />
          <span className="section-heading__shape section-heading__shape--right" aria-hidden="true" />

          <h2>
            {data.title}
            <br />
            <span>{data.titleAccent}</span>
          </h2>

          <p>{data.subtitle}</p>
          <div className="section-heading__divider" aria-hidden="true" />
        </div>

        <Carousel items={items} config={data.carousel} />
      </div>
    </section>
  );
};

export default FeaturesSection;
