// The e2e setup (production build, example content), pointed at the screen captures.
import base from "./playwright.config";

export default { ...base, testDir: "./screenshots", fullyParallel: true, workers: 4 };
