import contentUrl from "../data/content.json?url";

const getDelay = () => 1000 + Math.floor(Math.random() * 501);

const wait = (ms) => new Promise((resolve) => {
  window.setTimeout(resolve, ms);
});

const readContent = async () => {
  const response = await fetch(contentUrl);

  if (!response.ok) {
    throw new Error("Unable to load local content.");
  }

  return response.json();
};

const resolveAfterDelay = async (selector) => {
  const [content] = await Promise.all([readContent(), wait(getDelay())]);
  return selector(content);
};

export const fetchNavigation = () => resolveAfterDelay((content) => content.navigation);

export const fetchHeroContent = () => resolveAfterDelay((content) => content.hero);

export const fetchFeaturesContent = () => resolveAfterDelay((content) => content.featuresSection);
