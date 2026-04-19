import { useCallback, useEffect, useState } from "react";

const getItemsPerView = (config) => {
  if (window.innerWidth >= 1120) {
    return config.desktop;
  }

  if (window.innerWidth >= 720) {
    return config.tablet;
  }

  return config.mobile;
};

export const useCarousel = (length, itemsConfig) => {
  const [itemsPerView, setItemsPerView] = useState(() => getItemsPerView(itemsConfig));
  const [index, setIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);

  const maxIndex = Math.max(length - itemsPerView, 0);
  const safeIndex = Math.min(index, maxIndex);

  useEffect(() => {
    const handleResize = () => {
      setItemsPerView(getItemsPerView(itemsConfig));
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [itemsConfig]);

  const next = useCallback(() => {
    setIndex((current) => Math.min(Math.min(current, maxIndex) + 1, maxIndex));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setIndex((current) => Math.max(Math.min(current, maxIndex) - 1, 0));
  }, [maxIndex]);

  const onTouchStart = useCallback((event) => {
    setTouchStart(event.touches[0].clientX);
  }, []);

  const onTouchEnd = useCallback((event) => {
    if (touchStart === null) {
      return;
    }

    const distance = touchStart - event.changedTouches[0].clientX;

    if (Math.abs(distance) > 50) {
      if (distance > 0) {
        next();
      } else {
        prev();
      }
    }

    setTouchStart(null);
  }, [next, prev, touchStart]);

  return {
    index: safeIndex,
    itemsPerView,
    canGoPrev: safeIndex > 0,
    canGoNext: safeIndex < maxIndex,
    prev,
    next,
    onTouchStart,
    onTouchEnd
  };
};
