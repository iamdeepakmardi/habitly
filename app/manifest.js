export default function manifest() {
  return {
    name: "Habitly – Modern Habit Tracker & Analytics",
    short_name: "Habitly",
    description: "Track your habits, visualize your progress with heatmaps and analytics, and build lasting routines.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#6366F1",
    icons: [
      {
        src: "/logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  }
}
