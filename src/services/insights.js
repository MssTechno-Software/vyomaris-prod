import { api } from '../lib/api/client'
import { isMockMode } from '../lib/config'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import i18n from '../i18n'
import { insights as mockInsights, insightCategories } from '../data/mock/insights'
import { insightsFr } from '../data/mock/insights.fr'

/**
 * Insights / blog boundary. Today it serves the articles in data/mock/insights.js.
 * To connect a CMS (e.g. Sanity, Contentful, Strapi, WordPress REST), replace the
 * live branches below and map the CMS response to the same article shape:
 * { slug, title, excerpt, category, date, readingMinutes, author, body: Block[], isSample }
 *
 * Language: articles are fetched once and localised at render time (localizeInsight), so switching
 * language never refetches or flashes a loading state. In mock mode French text comes from
 * data/mock/insights.fr.js; a CMS can supply the same per-slug translations (or return
 * already-localised fields, which pass through unchanged). `category` stays a stable id; its label
 * is translated through common:categories.
 */
const translations = { fr: insightsFr }

export function localizeInsight(article, lng = i18n.resolvedLanguage) {
  const tr = article && translations[lng]?.[article.slug]
  return tr ? { ...article, ...tr } : article
}

/** Localises an article or a list of articles for the active language (memoised per language). */
export function useLocalizedInsights(data) {
  const { i18n: inst } = useTranslation()
  const lng = inst.resolvedLanguage
  return useMemo(() => (Array.isArray(data) ? data.map((a) => localizeInsight(a, lng)) : data ? localizeInsight(data, lng) : data), [data, lng])
}

const delay = (ms) => new Promise((r) => setTimeout(r, ms))

export async function listInsights({ category, query } = {}) {
  let items
  if (isMockMode) {
    await delay(250)
    items = mockInsights
  } else {
    items = await api.get('/insights')
  }
  const q = query?.trim().toLowerCase()
  return items
    .filter((a) => !category || category === 'All' || a.category === category)
    .filter((a) => {
      if (!q) return true
      const l = localizeInsight(a)
      return `${l.title} ${l.excerpt} ${a.category} ${i18n.t(`categories.${a.category}`)}`.toLowerCase().includes(q)
    })
    // Newest first; articles without a date keep their listed order.
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
}

export async function getInsight(slug) {
  if (isMockMode) {
    await delay(150)
    return mockInsights.find((a) => a.slug === slug) || null
  }
  return api.get(`/insights/${encodeURIComponent(slug)}`)
}

export function getCategories() {
  return ['All', ...insightCategories]
}
