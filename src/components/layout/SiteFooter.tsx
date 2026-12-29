import '~/components/layout/SiteFooter.css';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="site-footer__line">
          Senior software engineer in Karawang, Indonesia, solving messy problems with calm
          software.
        </p>
        <p className="site-footer__copy">© {year} Ridho Tamma</p>
      </div>
    </footer>
  );
}
