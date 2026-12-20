export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()

  const apiFetcher = async (
    type: 'single-types' | 'collection-types' | 'blogs',
    resource?: string,
    slug?: string,
    options: { query?: Record<string, any>; [key: string]: any } = {},
  ) => {
    const baseURL = (config.public.baseUrl as string).replace(/\/+$/, '')

    const liveBranch = config.public.liveBranch as string | undefined
    const currentBranch = config.public.currentBranch as string | undefined
    const isLive = !liveBranch || liveBranch === currentBranch

    let path = `/api/public/v1/${type}`
    if (type !== 'blogs' && resource) path += `/${resource}`
    if (type === 'collection-types' && slug) path += `/entries/${encodeURIComponent(slug)}`
    else if (type === 'blogs' && resource) path += `/${encodeURIComponent(resource)}`

    const mergedQuery = {
      ...(isLive && { env: 'live' }),
      locale: 'en',
      ...options.query,
    }

    return $fetch(`${baseURL}${path}`, { ...options, query: mergedQuery })
  }

  return { provide: { api: apiFetcher } }
})
