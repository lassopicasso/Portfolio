export const SocialMedia = ({ className = "" }: { className?: string }) => (
  <div className={`${className} social-media`}>
    <a href="https://github.com/lassopicasso" aria-label="GitHub">
      <i className="fab fa-github" />
    </a>
    <a
      href="https://www.linkedin.com/in/lars-walderhaug-5924a349/"
      aria-label="LinkedIn"
    >
      <i className="fab fa-linkedin" />
    </a>
    <a className="social-media__cv" href="/CV-portfolio.pdf">
      CV
    </a>
  </div>
);
