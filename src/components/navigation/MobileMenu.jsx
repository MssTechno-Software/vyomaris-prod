import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { X, ArrowRight, ChevronDown } from 'lucide-react'
import Logo from '../common/Logo'
import Button from '../ui/Button'
import { mainNav } from '../../data/navigation'
import { site } from '../../data/site'
import { useServices } from '../../i18n/content'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from './LanguageSwitcher'

/** Full-screen accessible mobile navigation (modal dialog with focus trap + scroll lock). */
export default function MobileMenu({ open, onClose }) {
  const { t } = useTranslation()
  const services = useServices()
  const ref = useRef(null)
  const { pathname } = useLocation()
  const items = mainNav.filter((n) => n.to !== '/' || pathname !== '/')
  const [servicesOpen, setServicesOpen] = useState(() => pathname.startsWith('/services'))
  // Other expandable groups (e.g. Insights → Knowledge Lab), open by default on their own pages.
  const [groupOpen, setGroupOpen] = useState(() => Object.fromEntries(mainNav.filter((n) => n.children).map((n) => [n.key, pathname.startsWith(n.to)])))

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const returnTo = document.activeElement
    const focusables = () => ref.current?.querySelectorAll('a[href], button:not([disabled])') ?? []
    requestAnimationFrame(() => focusables()[0]?.focus())
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        const els = [...focusables()]
        if (!els.length) return
        const first = els[0], last = els[els.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
      returnTo?.focus?.()
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label={t('header.siteMenu')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-white nav:hidden"
        >
          <div className="container-x flex h-18 shrink-0 items-center justify-between">
            <Logo onClick={onClose} />
            <button type="button" onClick={onClose} aria-label={t('header.closeMenu')} className="grid size-11 place-items-center rounded-full ring-1 ring-line">
              <X aria-hidden className="size-5" />
            </button>
          </div>
          <nav aria-label={t('header.mobileNav')} className="container-x flex-1 pt-6 pb-10">
            <ul className="divide-y divide-line border-y border-line">
              {items.map((item, i) => (
                <motion.li key={item.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, duration: 0.4 }}>
                  {item.children ? (
                    <>
                      <div className="flex items-center justify-between">
                        <NavLink
                          to={item.to}
                          end
                          onClick={onClose}
                          className={({ isActive }) => `flex-1 py-4 text-2xl tracking-[-0.02em] ${isActive ? 'text-blue-ink' : 'text-ink'}`}
                        >
                          {t(`nav.${item.key}`)}
                        </NavLink>
                        <button
                          type="button"
                          onClick={() => setGroupOpen((g) => ({ ...g, [item.key]: !g[item.key] }))}
                          aria-expanded={!!groupOpen[item.key]}
                          aria-controls={`mobile-${item.key}`}
                          aria-label={groupOpen[item.key] ? t(`header.hide${item.key[0].toUpperCase()}${item.key.slice(1)}`) : t(`header.show${item.key[0].toUpperCase()}${item.key.slice(1)}`)}
                          className="-mr-2 grid size-11 place-items-center rounded-full text-slate transition-colors hover:bg-cloud"
                        >
                          <ChevronDown aria-hidden className={`size-5 transition-transform duration-300 ${groupOpen[item.key] ? 'rotate-180' : ''}`} />
                        </button>
                      </div>
                      <AnimatePresence initial={false}>
                        {groupOpen[item.key] && (
                          <motion.div
                            id={`mobile-${item.key}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <ul className="mb-4 grid gap-1.5 rounded-2xl bg-cloud p-2">
                              {item.children.map((c) => (
                                <li key={c.key}>
                                  <NavLink
                                    to={c.to}
                                    end={c.end}
                                    onClick={onClose}
                                    className={({ isActive }) => `block rounded-xl p-3 transition-colors ${isActive ? 'bg-white' : 'hover:bg-white'}`}
                                  >
                                    <span className="block text-base font-medium text-ink">{t(`nav.${c.key}`)}</span>
                                    <span className="block text-sm text-gold-ink">{t(`nav.${c.descKey}`)}</span>
                                  </NavLink>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : item.mega ? (
                    <>
                      <div className="flex items-center justify-between">
                        <NavLink
                          to={item.to}
                          end
                          onClick={onClose}
                          className={({ isActive }) => `flex-1 py-4 text-2xl tracking-[-0.02em] ${isActive ? 'text-blue-ink' : 'text-ink'}`}
                        >
                          {t(`nav.${item.key}`)}
                        </NavLink>
                        <button
                          type="button"
                          onClick={() => setServicesOpen((v) => !v)}
                          aria-expanded={servicesOpen}
                          aria-controls="mobile-services"
                          aria-label={servicesOpen ? t('header.hideServices') : t('header.showServices')}
                          className="-mr-2 grid size-11 place-items-center rounded-full text-slate transition-colors hover:bg-cloud"
                        >
                          <ChevronDown aria-hidden className={`size-5 transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`} />
                        </button>
                      </div>
                      <AnimatePresence initial={false}>
                        {servicesOpen && (
                          <motion.div
                            id="mobile-services"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <ul className="mb-4 grid gap-1.5 rounded-2xl bg-cloud p-2">
                              {services.map((sv) => (
                                <li key={sv.id}>
                                  <NavLink
                                    to={sv.to}
                                    onClick={onClose}
                                    className={({ isActive }) => `flex items-center gap-3.5 rounded-xl p-3 transition-colors ${isActive ? 'bg-white' : 'hover:bg-white'}`}
                                  >
                                    <span className={`tile size-10 ${{ grants: 'tile-gold', finance: 'tile-navy' }[sv.id] ?? ''}`}><sv.icon aria-hidden className="size-5" strokeWidth={1.7} /></span>
                                    <span>
                                      <span className="block text-base font-medium text-ink">{sv.name}</span>
                                      <span className="block text-sm text-gold-ink">{sv.kind}</span>
                                    </span>
                                  </NavLink>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={onClose}
                      className={({ isActive }) => `flex items-center justify-between py-4 text-2xl tracking-[-0.02em] ${isActive ? 'text-blue-ink' : 'text-ink'}`}
                    >
                      {t(`nav.${item.key}`)}
                      <ArrowRight aria-hidden className="size-5 text-slate" />
                    </NavLink>
                  )}
                </motion.li>
              ))}
            </ul>
            <div className="mt-10 grid gap-3">
              <Button to="/contact?intent=consultation" size="lg" onClick={onClose}>{t('actions.bookConsultation')}</Button>
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-6">
                <span className="text-sm font-medium text-slate">{t('language.label')}</span>
                <LanguageSwitcher size="lg" />
              </div>
              <p className="mt-4 text-sm text-slate">
                <span className="block"><a href={`mailto:${site.email}`}>{site.email}</a></span>
                <a href={site.phoneHref}>{site.phone}</a>
              </p>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
