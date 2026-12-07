// Fond fixe : grille fine façon terminal, estompée vers les bords.
const AnimatedBackground = () => (
  <div
    aria-hidden="true"
    className="fixed inset-0 z-0 pointer-events-none bg-light-surface dark:bg-dark-deep transition-colors duration-500"
  >
    <div className="absolute inset-0 [background-size:44px_44px] [mask-image:radial-gradient(ellipse_80%_70%_at_70%_20%,#000_30%,transparent_85%)] bg-[linear-gradient(rgba(30,41,59,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(30,41,59,0.06)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(243,244,246,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(243,244,246,0.045)_1px,transparent_1px)]" />
  </div>
);

export default AnimatedBackground;
