export type AssetStatus = 'available' | 'missing';

/**
 * Checks against the build-time public asset manifest (`__PUBLIC_ASSETS__`)
 * so missing optional files (photo, resume, certificates, screenshots) never
 * trigger 404 console errors while still activating automatically once added.
 */
export function useAssetExists(url: string | undefined): AssetStatus {
  if (!url) return 'missing';
  const assets = typeof __PUBLIC_ASSETS__ !== 'undefined' ? __PUBLIC_ASSETS__ : [];
  return assets.includes(url) ? 'available' : 'missing';
}
