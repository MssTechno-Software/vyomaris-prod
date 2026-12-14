import { Link } from 'react-router'
import Logo from '../common/Logo'
import { Stagger, StaggerItem } from '../motion/InView'
import Placeholder from '../common/Placeholder'
import { footerNav } from '../../data/navigation'
import { site } from '../../data/site'
import { useTranslation } from 'react-i18next'

function LinkedInIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zm7 0h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.45h-4v-4.83c0-1.15-.02-2.64-1.6-2.64-1.61 0-1.86 1.26-1.86 2.55v4.92h-4z" />
    </svg>
  )
}

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()
  return (
    <footer className="on-dark bg-navy">
      <Stagger className="container-x grid gap-14 py-20 lg:grid-cols-12">
        <StaggerItem className="lg:col-span-4">
          <Logo light />
          <p className="measure mt-6 max-w-sm text-white/75">{t('site.tagline')}</p>
          <div className="mt-8 space-y-1.5 text-sm text-white/75">
            <p><Placeholder>{site.email}</Placeholder></p>
            <p><Placeholder>{site.phone}</Placeholder></p>
            <p><Placeholder>{t('site.address')}</Placeholder></p>
          </div>
        </StaggerItem>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8 lg:pl-12">
          {footerNav.map((col) => (
            <StaggerItem key={col.key}>
              <h2 className="font-sans text-[0.95rem] font-semibold text-champagne">{t(`nav.${col.key}`)}</h2>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.key}>
                    <Link to={l.to} className="link-sweep text-[0.95rem] text-white/80 hover:text-white">{t(l.key)}</Link>
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </div>
      </Stagger>
      <div className="border-t border-white/15">
        <div className="container-x flex flex-col gap-4 py-7 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
          <p>© {year} <Placeholder>{t('site.legalName')}</Placeholder>. {t('footer.rights')}</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="link-sweep hover:text-white">{t('footer.privacy')}</Link>
            <Link to="/terms" className="link-sweep hover:text-white">{t('footer.terms')}</Link>
            <a href={site.social.linkedin} aria-label={t('footer.linkedin')} className="transition-[color,transform] duration-300 hover:-translate-y-0.5 hover:text-white"><LinkedInIcon className="size-4" /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
