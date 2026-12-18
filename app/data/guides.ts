// The translated docs pages: their paths and the order of their sections. The text is in
// `guides` of i18n/content/<code>.ts. The English-only guide (docs/user-guide.md) follows them in
// the navigation; nuxt.config.ts refuses a slug that one of its pages already uses.
// No imports with side effects: nuxt.config.ts and the server read this file too.
import type { GuideId, GuideSectionIds } from '../../i18n/content/types'

export const guides: { [K in GuideId]: { slug: string, sections: GuideSectionIds[K][] } } = {
  start: { slug: 'first-steps', sections: ['install', 'account', 'task', 'modes'] },
  organizations: { slug: 'organizations', sections: ['label', 'private', 'roles', 'invite', 'domains'] },
  computers: { slug: 'computers', sections: ['where', 'paid', 'stations', 'logs', 'add', 'offline'] },
  servers: { slug: 'servers', sections: ['machine', 'sleep', 'ai', 'buy', 'end'] },
  engines: { slug: 'engines', sections: ['apps', 'acp', 'local', 'missing'] },
  routines: { slug: 'webhooks', sections: ['routine', 'address', 'signature', 'waiting', 'requests'] },
  chrome: { slug: 'chrome-and-plugins', sections: ['panel', 'chat', 'plugins'] },
  billing: { slug: 'plans-and-billing', sections: ['free', 'team', 'servers', 'tax', 'cancel'] },
  license: { slug: 'license', sections: ['free', 'agpl', 'eula', 'mit'] },
}

/** Reading order: the navigation, the overview and previous / next. */
export const guideOrder: GuideId[] = ['start', 'organizations', 'computers', 'servers', 'engines', 'routines', 'chrome', 'billing', 'license']

export const guideIdOf = (slug: string) => guideOrder.find(id => guides[id].slug === slug)

/** Every translated page as a site path, e.g. /docs/first-steps/. */
export const guidePaths = guideOrder.map(id => `/docs/${guides[id].slug}/`)
