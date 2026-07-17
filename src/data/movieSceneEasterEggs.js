/*
  VANILLA TEQUILA — MOVIE-SCENE EASTER EGGS

  Add every movie scene here later.

  IMPORTANT:
  - `trigger` is the secret phrase she types anywhere on the website.
  - `clueText` is the subtle hint shown on the routes in `clueRoutes`.
  - Put clips and posters inside:
      public/story-assets/movie-scenes/
  - Set `enabled: true` when an easter egg is ready.
*/

export const MOVIE_SCENE_DISCOVERY_STORAGE_KEY =
  "vanillaMovieSceneDiscoveries";

export const movieSceneEasterEggs = [
  {
    id: "movie-night-demo",
    enabled: true,

    /*
      Temporary test phrase.
      Type this anywhere on the website:
      movie night
    */
    trigger: "movie night",

    emoji: "🎬",
    collectionLabel: "A shared movie memory",

    movieTitle: "[MOVIE TITLE]",
    sceneTitle: "[HER FAVOURITE SCENE]",

    message:
      "[Add your personal line about this movie, the scene, or the conversation you had after watching it.]",

    /*
      This clue appears only on the listed routes.
      It does not openly tell her what to type.
    */
    clueText:
      "Some scenes return when the night remembers what you watched together.",

    clueRoutes: ["/birthday-preview"],

    /*
      Later place the real media inside:
      public/story-assets/movie-scenes/

      Example:
      clipSrc: "/story-assets/movie-scenes/movie-one-scene.mp4",
      posterSrc: "/story-assets/movie-scenes/movie-one-poster.jpg",
    */
    clipSrc: "",
    posterSrc: "",

    hideClueAfterDiscovery: true,
  },

  /*
    COPY THIS OBJECT FOR EACH NEW MOVIE.

    {
      id: "unique-movie-id",
      enabled: false,
      trigger: "secret phrase",
      emoji: "🎞️",
      collectionLabel: "A shared movie memory",
      movieTitle: "Movie name",
      sceneTitle: "Her favourite scene",
      message: "Your personal message.",
      clueText: "A subtle clue.",
      clueRoutes: ["/birthday-music", "/choose-mood"],
      clipSrc: "/story-assets/movie-scenes/file-name.mp4",
      posterSrc: "/story-assets/movie-scenes/file-name-poster.jpg",
      hideClueAfterDiscovery: true,
    },
  */
];

export function getEnabledMovieSceneEasterEggs() {
  return movieSceneEasterEggs.filter(
    (scene) =>
      scene.enabled &&
      typeof scene.trigger === "string" &&
      scene.trigger.trim().length > 0
  );
}

export function routeMatchesMovieClue(scene, pathname) {
  if (!Array.isArray(scene.clueRoutes)) return false;

  const normalizedPath =
    pathname === "/" ? "/" : pathname.replace(/\/+$/, "");

  return scene.clueRoutes.some((route) => {
    const normalizedRoute =
      route === "/" ? "/" : route.replace(/\/+$/, "");

    return normalizedPath === normalizedRoute;
  });
}
