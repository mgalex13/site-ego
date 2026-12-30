const Header = () => (
  <header className="site-header">
    <div className="site-header-inner">
      <a href="#home" className="wordmark" aria-label="EGO Architecture — Home">
        <img src="/arc-ego.svg" alt="" width="58" height="38" />
        <span>EGO Architecture</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#services">Services</a>
        <a href="#studio">Studio</a>
        <a href="#contact">Contact</a>
      </nav>
    </div>
  </header>
);

export default Header;
