import type { MetadataRoute } from 'next'
import { isProductionDeployment } from 'lib/deployment'
import { url } from 'lib/paths'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        ...(isProductionDeployment ? { allow: '/' } : { disallow: '/' })
      },
      {
        userAgent: 'CCBot',
        disallow: '/'
      },
      {
        userAgent: 'GPTBot',
        disallow: '/'
      },
      {
        userAgent: 'ChatGPT-User',
        disallow: '/'
      }
    ],
    sitemap: url('/sitemap.xml')
  }
}
