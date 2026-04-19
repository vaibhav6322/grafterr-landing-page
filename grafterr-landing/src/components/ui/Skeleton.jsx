import PropTypes from "prop-types";

const Skeleton = ({ variant }) => {
  if (variant === "hero") {
    return (
      <section className="section">
        <div className="container skeleton skeleton--hero">
          <div className="skeleton-line skeleton-line--title" />
          <div className="skeleton-line skeleton-line--title short" />
          <div className="skeleton-line skeleton-line--copy" />
          <div className="skeleton-button" />
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container skeleton skeleton--features">
        <div className="skeleton-line skeleton-line--heading" />
        <div className="skeleton-line skeleton-line--copy medium" />
        <div className="skeleton-cards">
          {[0, 1, 2].map((item) => (
            <div key={item} className="skeleton-card" />
          ))}
        </div>
      </div>
    </section>
  );
};

Skeleton.propTypes = {
  variant: PropTypes.oneOf(["hero", "features"]).isRequired
};

export default Skeleton;
