const Footer = () => (
  <footer className="site-footer">
    <div className="site-container footer-inner">
      <div>
        <a href="#home" className="wordmark"><img src="/arc-ego.svg" alt="" width="58" height="38" /><span>EGO Architecture</span></a>
        <p>© {new Date().getFullYear()} EGO Architecture SRL</p>
      </div>
      <div className="footer-legal">
        <p>CUI: 50331965</p>
        <p>Nr. Reg. Com.: J02/1033/2024</p>
      </div>
      <a className="text-link" href="#home">Back to top ↑</a>
    </div>
  </footer>
);
export default Footer;
