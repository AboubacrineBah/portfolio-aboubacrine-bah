const externalAsset = /^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i

export function optimizedImagePath(path) {
  if (externalAsset.test(path)) return path
  return path.replace(/\.(?:jpe?g|png)$/i, '.webp')
}

export default function publicAssetUrl(path, baseUrl) {
  const optimizedPath = optimizedImagePath(path)
  if (externalAsset.test(optimizedPath)) return optimizedPath

  const base = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`
  return `${base}${optimizedPath.replace(/^\/+/, '')}`
}
