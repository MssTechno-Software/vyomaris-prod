import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { services } from '../data/services'
import { industries } from '../data/industries'
import { processSteps } from '../data/process'
import { knowledgeEntries } from '../data/knowledgeLab'

/*
 * Language-aware content. Structure (ids, routes, icons) stays in src/data; the words come from the
 * active locale, so every consumer re-renders in the new language the moment it changes.
 */

/** Services with translated name, kind, short, long and points. */
export function useServices() {
  const { t, i18n } = useTranslation('common')
  return useMemo(
    () => services.map((s) => ({ ...s, ...t(`services.${s.id}`, { returnObjects: true }) })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [i18n.resolvedLanguage],
  )
}

export function useService(id) {
  return useServices().find((s) => s.id === id)
}

/** Industries with translated name, summary, challenges and help. */
export function useIndustries() {
  const { t, i18n } = useTranslation('industries')
  return useMemo(
    () => industries.map((ind) => ({ ...ind, ...t(`items.${ind.id}`, { returnObjects: true }) })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [i18n.resolvedLanguage],
  )
}

/** Knowledge Lab entries with translated title, summary, body and takeaways. */
export function useKnowledgeLab() {
  const { t, i18n } = useTranslation('knowledge')
  return useMemo(
    () => knowledgeEntries.map((e) => ({ ...e, ...t(`items.${e.slug}`, { returnObjects: true }) })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [i18n.resolvedLanguage],
  )
}

/** The six engagement steps with translated title, summary, detail and outcome. */
export function useProcessSteps() {
  const { t, i18n } = useTranslation('process')
  return useMemo(() => {
    const steps = t('steps', { returnObjects: true })
    return processSteps.map((s, i) => ({ ...s, ...steps[i] }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i18n.resolvedLanguage])
}
