import { Link } from 'react-router'
import Logo from '../common/Logo'
import { footerNav } from '../../data/navigation'
import { site } from '../../data/site'
import { useTranslation } from 'react-i18next'

const link = 'link-sweep hover:text-blue-ink'

/** Four plain columns: who we are, services, company, and every way to reach us together in the last one. */
export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()
  return (
    <footer className="bg-[#dbe7f2] text-[0.95rem] text-[#44536b]">
      <div className="container-x grid gap-x-8 gap-y-12 py-14 sm:grid-cols-2 md:py-16 lg:grid-cols-[1.2fr_1.15fr_0.7fr_1.25fr] lg:gap-x-12">
        <div className="max-w-[19rem]">
          <Logo full />
          <p className="mt-5 leading-relaxed">{t('site.tagline')}</p>
        </div>
        {footerNav.map((col) => (
          <div key={col.key}>
            <h2 className="font-sans text-base font-semibold text-ink">{t(`nav.${col.key}`)}</h2>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => <li key={l.key}><Link to={l.to} className={link}>{t(l.key)}</Link></li>)}
            </ul>
            {col.key === 'getInTouch' && (
              <address className="mt-5 space-y-2.5 border-t border-navy/15 pt-5 not-italic">
                <p><a href={`mailto:${site.email}`} className={link}>{site.email}</a></p>
                <p><a href={site.phoneHref} className={link}>{site.phone}</a></p>
                <p>{site.address}</p>
              </address>
            )}
          </div>
        ))}
      </div>
      <div className="container-x">
        <div className="flex flex-col gap-3 border-t border-navy/15 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. {t('footer.rights')}</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className={link}>{t('footer.privacy')}</Link>
            <Link to="/terms" className={link}>{t('footer.terms')}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
