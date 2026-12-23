import { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, Menu, ArrowRight } from 'lucide-react'
import Logo from '../common/Logo'
import Button from '../ui/Button'
import MobileMenu from './MobileMenu'
import LanguageSwitcher from './LanguageSwitcher'
import { mainNav } from '../../data/navigation'
import { useServices } from '../../i18n/content'
import { useTranslation } from 'react-i18next'
import useScrolled from '../../hooks/useScrolled'

/* The bar's items are pills: the current page (or an open menu) sits in a grey one, as does hover. */
const itemCls = (active, open = false) =>
  `group relative flex items-center whitespace-nowrap rounded-full px-2.5 py-2 text-[0.9rem] xl:px-3 xl:text-[0.94rem] tracking-[-0.005em] transition-[color,background-color] duration-300 ${active || open ? 'bg-navy/[0.07] text-ink' : 'text-slate hover:bg-navy/[0.045] hover:text-ink'}`
const practiceTile = { sred: '', grants: 'tile-gold', finance: 'tile-navy' }

/**
 * A compact dropdown for nav items with `children` (Insights → Articles, Knowledge Lab). Same trigger
 * styling, hover timing and keyboard behaviour as the Services menu, in a small Liquid Glass panel.
 */
function NavDropdown({ item }) {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const closeTimer = useRef()
  const openedAt = useRef(0)
  const triggerRef = useRef(null)
  const panelRef = useRef(null)
  const id = `nav-${item.key}`
  const active = pathname === item.to || pathname.startsWith(`${item.to}/`)

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); triggerRef.current?.focus() } }
    const onClick = (e) => { if (!panelRef.current?.contains(e.target) && !triggerRef.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [open])
  useEffect(() => () => clearTimeout(closeTimer.current), [])

  const show = () => { clearTimeout(closeTimer.current); if (!open) openedAt.current = Date.now(); setOpen(true) }
  const hide = () => { closeTimer.current = setTimeout(() => setOpen(false), 180) }
  // A click right after hover-open should not immediately close the menu.
  const toggle = () => setOpen((v) => (v && Date.now() - openedAt.current < 600 ? true : !v))
  const links = () => [...(panelRef.current?.querySelectorAll('a[href]') ?? [])]
  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); show(); requestAnimationFrame(() => links()[0]?.focus()) }
  }
  const onPanelKeyDown = (e) => {
    const els = links(), i = els.indexOf(document.activeElement)
    if (e.key === 'ArrowDown') { e.preventDefault(); els[(i + 1) % els.length]?.focus() }
    if (e.key === 'ArrowUp') { e.preventDefault(); i <= 0 ? triggerRef.current?.focus() : els[i - 1]?.focus() }
  }
  const onBlur = (e) => {
    const to = e.relatedTarget
    if (to && !panelRef.current?.contains(to) && !triggerRef.current?.contains(to)) setOpen(false)
  }

  return (
    <li className="relative" onMouseEnter={show} onMouseLeave={hide} onBlur={onBlur}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={toggle}
        onKeyDown={onKeyDown}
        className={`gap-1 ${itemCls(active, open)}`}
      >
        {t(`nav.${item.key}`)}
        <ChevronDown aria-hidden strokeWidth={2.2} className={`size-3.5 opacity-60 transition-[transform,opacity] duration-500 ease-out-expo group-hover:opacity-100 ${open ? 'rotate-180 opacity-100' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={id}
            ref={panelRef}
            onKeyDown={onPanelKeyDown}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.18, ease: 'easeIn' } }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-full w-[22rem] -translate-x-1/2 pt-3"
          >
            <ul className="rounded-[1.5rem] border border-white/80 bg-cloud/[0.97] p-2 shadow-[0_1px_0_rgb(255_255_255/0.9)_inset,0_0_0_1px_rgb(17_38_74/0.05),0_30px_70px_-30px_rgb(22_56_107/0.45)] backdrop-blur-2xl backdrop-saturate-150">
              {item.children.map((c) => (
                <li key={c.key}>
                  <NavLink
                    to={c.to}
                    end={c.end}
                    className={({ isActive }) => `group/link block rounded-[1.1rem] px-4 py-3.5 transition-[background-color,box-shadow] duration-300 hover:bg-white hover:shadow-[0_10px_30px_-18px_rgb(17_38_74/0.35)] focus-visible:bg-white ${isActive ? 'bg-white/70' : ''}`}
                  >
                    <span className="flex items-center justify-between gap-3 text-[0.98rem] font-semibold tracking-[-0.01em] text-ink">
                      {t(`nav.${c.key}`)}
                      <ArrowRight aria-hidden className="size-3.5 text-blue-ink opacity-0 transition-[opacity,transform] duration-300 group-hover/link:translate-x-0.5 group-hover/link:opacity-100" />
                    </span>
                    <span className="mt-0.5 block text-[0.85rem] leading-snug text-slate">{t(`nav.${c.descKey}`)}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export default function Header() {
  const { t } = useTranslation()
  const services = useServices()
  const scrolled = useScrolled(12)
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()
  const closeTimer = useRef()
  const triggerRef = useRef(null)
  const panelRef = useRef(null)

  // Close menus on navigation
  useEffect(() => {
    setMegaOpen(false)
    setMobileOpen(false)
  }, [pathname])

  // Escape closes mega menu and returns focus; outside click closes it
  useEffect(() => {
    if (!megaOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMegaOpen(false)
        triggerRef.current?.focus()
      }
    }
    const onClick = (e) => {
      if (!panelRef.current?.contains(e.target) && !triggerRef.current?.contains(e.target)) setMegaOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [megaOpen])

  const hoverOpenedAt = useRef(0)
  const open = () => {
    clearTimeout(closeTimer.current)
    if (!megaOpen) hoverOpenedAt.current = Date.now()
    setMegaOpen(true)
  }
  // A click right after hover-open should not immediately close the menu.
  const toggle = () => setMegaOpen((v) => (v && Date.now() - hoverOpenedAt.current < 600 ? true : !v))
  const scheduleClose = () => { closeTimer.current = setTimeout(() => setMegaOpen(false), 180) }

  // Keyboard: the panel lives outside the nav in the DOM, so route Tab focus through it explicitly.
  const panelLinks = () => [...(panelRef.current?.querySelectorAll('a[href]') ?? [])]
  const onTriggerKeyDown = (e) => {
    if (e.key === 'ArrowDown' || (e.key === 'Tab' && !e.shiftKey && megaOpen)) {
      e.preventDefault()
      clearTimeout(closeTimer.current)
      setMegaOpen(true)
      requestAnimationFrame(() => panelLinks()[0]?.focus())
    }
  }
  const onPanelKeyDown = (e) => {
    if (e.key !== 'Tab') return
    const links = panelLinks()
    if (e.shiftKey && document.activeElement === links[0]) {
      e.preventDefault()
      triggerRef.current?.focus()
    } else if (!e.shiftKey && document.activeElement === links[links.length - 1]) {
      // Continue to the nav item after Services, and close.
      e.preventDefault()
      const navLinks = [...document.querySelectorAll('#primary-nav a, #primary-nav button')]
      const next = navLinks[navLinks.indexOf(triggerRef.current) + 1]
      setMegaOpen(false)
      next?.focus()
    }
  }
  const onPanelBlur = (e) => {
    const to = e.relatedTarget
    if (to && !panelRef.current?.contains(to) && !triggerRef.current?.contains(to)) setMegaOpen(false)
  }
  const servicesActive = pathname.startsWith('/services')
  const solid = scrolled || megaOpen
  // The logo is the way home; the desktop bar lists the sections only (the mobile menu keeps Home).
  const navItems = mainNav.filter((n) => n.to !== '/')

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-blue focus:px-5 focus:py-3 focus:text-white">
        {t('header.skip')}
      </a>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none fixed inset-x-0 top-2 z-50 px-2 md:top-3 md:px-4"
      >
        {/* A floating glass bar: clearer over the page's top, more solid once content passes behind it */}
        <div
          className={`pointer-events-auto mx-auto flex h-15 max-w-[1224px] items-center justify-between gap-4 rounded-full border border-white/90 pl-4 pr-2 transition-[background-color,box-shadow] duration-500 ease-out-expo md:h-17 md:pl-5 md:pr-3 xl:gap-5 ${
            solid
              ? 'bg-white/82 shadow-[inset_0_1px_0_#fff,0_0_0_1px_rgb(22_56_107/0.06),0_18px_44px_-24px_rgb(22_56_107/0.42)] backdrop-blur-2xl backdrop-saturate-[1.8]'
              : 'bg-white/62 shadow-[inset_0_1px_0_#fff,0_0_0_1px_rgb(22_56_107/0.045),0_14px_36px_-26px_rgb(22_56_107/0.35)] backdrop-blur-xl backdrop-saturate-150'
          }`}
        >
          <Logo />

          <nav id="primary-nav" aria-label={t('header.primary')} className="hidden min-w-0 nav:block">
            <ul className="flex items-center gap-0.5">
              {navItems.map((item) =>
                item.children ? (
                  <NavDropdown key={item.key} item={item} />
                ) : item.mega ? (
                  <li key={item.key} onMouseEnter={open} onMouseLeave={scheduleClose}>
                    <button
                      ref={triggerRef}
                      type="button"
                      aria-expanded={megaOpen}
                      aria-controls="mega-services"
                      onClick={toggle}
                      onKeyDown={onTriggerKeyDown}
                      className={`gap-1 ${itemCls(servicesActive, megaOpen)}`}
                    >
                      {t('nav.services')}
                      <ChevronDown aria-hidden strokeWidth={2.2} className={`size-3.5 opacity-60 transition-[transform,opacity] duration-500 ease-out-expo group-hover:opacity-100 ${megaOpen ? 'rotate-180 opacity-100' : ''}`} />
                    </button>
                  </li>
                ) : (
                  <li key={item.key}>
                    <NavLink to={item.to} end={item.to === '/'} className={({ isActive }) => itemCls(isActive)}>
                      {t(`nav.${item.key}`)}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <LanguageSwitcher />
            <span className="hidden sm:block"><Button to="/contact?intent=consultation">{t('header.cta')}</Button></span>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t('header.openMenu')}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="grid size-11 place-items-center rounded-full bg-white/70 ring-1 ring-line transition-colors hover:bg-white nav:hidden"
            >
              <Menu aria-hidden className="size-5" />
            </button>
          </div>
        </div>

      </motion.header>

      {/* Services mega menu: a sibling of the header (not a child) so its backdrop blur samples the page,
          and a near-opaque surface so nothing behind it competes with the text. */}
      <AnimatePresence>
        {megaOpen && (
          <div className="pointer-events-none fixed inset-x-0 top-20 z-[49] hidden justify-center px-4 pt-3 nav:flex">
            <motion.div
              id="mega-services"
              ref={panelRef}
              role="region"
              aria-label={t('nav.services')}
              onMouseEnter={open}
              onMouseLeave={scheduleClose}
              onBlur={onPanelBlur}
              onKeyDown={onPanelKeyDown}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6, transition: { duration: 0.18, ease: 'easeIn' } }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto w-full max-w-[1224px] rounded-[1.75rem] border border-white/80 bg-cloud/[0.97] p-2.5 shadow-[0_1px_0_rgb(255_255_255/0.9)_inset,0_0_0_1px_rgb(17_38_74/0.05),0_30px_70px_-30px_rgb(22_56_107/0.45)] backdrop-blur-2xl backdrop-saturate-150"
            >
              <div className="grid grid-cols-[repeat(3,minmax(0,1fr))_17rem] gap-2 xl:grid-cols-[repeat(3,minmax(0,1fr))_19rem]">
                <ul className="col-span-3 grid grid-cols-3">
                  {services.map((s, i) => (
                    <motion.li
                      key={s.id}
                      className="relative"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.04 + i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {i > 0 && <span aria-hidden className="absolute inset-y-6 left-0 w-px bg-line/70" />}
                      <Link
                        to={s.to}
                        className="group flex h-full flex-col rounded-[1.25rem] p-5 transition-[background-color,box-shadow] duration-300 hover:bg-white hover:shadow-[0_10px_30px_-18px_rgb(17_38_74/0.35)] focus-visible:bg-white"
                      >
                        <span className={`tile size-11 ${practiceTile[s.id]}`}>
                          <s.icon aria-hidden strokeWidth={1.7} className="size-5" />
                        </span>
                        <span className="mt-4 text-[1.02rem] font-semibold tracking-[-0.01em] text-ink">{s.name}</span>
                        <span className="mt-0.5 text-[0.82rem] font-medium text-gold-ink">{s.kind}</span>
                        <span className="mt-2.5 text-[0.88rem] leading-relaxed text-slate">{s.short}</span>
                        <span className="mt-auto flex items-center gap-1 pt-4 text-[0.85rem] font-medium text-blue-ink">
                          {t('header.learnMore')}
                          <ArrowRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.12 }}
                  className="flex flex-col justify-center card-sky rounded-[1.25rem] px-6 py-5"
                >
                  <p className="text-[0.82rem] font-medium text-gold-ink">{t('header.megaTitle')}</p>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-ink">{t('header.megaBody')}</p>
                  <div className="mt-4 grid gap-0.5 border-t border-navy/10 pt-3 text-[0.9rem]">
                    <Link to="/services" className="group flex items-center justify-between rounded-lg py-1.5 font-medium text-blue-ink transition-colors hover:text-blue-deep">
                      {t('header.exploreAll')} <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                    <Link to="/contact?intent=consultation" className="group flex items-center justify-between rounded-lg py-1.5 font-medium text-blue-ink transition-colors hover:text-blue-deep">
                      {t('actions.bookConsultation')} <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
