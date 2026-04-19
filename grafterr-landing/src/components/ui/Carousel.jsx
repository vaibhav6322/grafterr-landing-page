import PropTypes from "prop-types";
import { useCarousel } from "../../hooks/useCarousel";

const Carousel = ({ items, config }) => {
  const { index, itemsPerView, canGoPrev, canGoNext, prev, next, onTouchStart, onTouchEnd } =
    useCarousel(items.length, config.itemsPerView);

  return (
    <div className="carousel-block">
      <div className="carousel-viewport" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div className={`carousel-track carousel-track--${itemsPerView}-${index}`}>
          {items.map((item, itemIndex) => (
            <div key={itemIndex} className={`carousel-slide carousel-slide--${itemsPerView}`}>
              {item}
            </div>
          ))}
        </div>
      </div>

      {config.showArrows ? (
        <div className="carousel-controls">
          <button type="button" onClick={prev} disabled={!canGoPrev} aria-label="Previous product">
            <span className="carousel-arrow carousel-arrow--left" aria-hidden="true" />
          </button>
          <button type="button" onClick={next} disabled={!canGoNext} aria-label="Next product">
            <span className="carousel-arrow carousel-arrow--right" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
};

Carousel.propTypes = {
  items: PropTypes.arrayOf(PropTypes.node).isRequired,
  config: PropTypes.shape({
    itemsPerView: PropTypes.shape({
      mobile: PropTypes.number.isRequired,
      tablet: PropTypes.number.isRequired,
      desktop: PropTypes.number.isRequired
    }).isRequired,
    showArrows: PropTypes.bool.isRequired
  }).isRequired
};

export default Carousel;
