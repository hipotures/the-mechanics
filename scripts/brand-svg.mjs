// A fixed graphite tile for browser and installed-app icons.
export function faviconSvg(logo) {
  return logo.replace(/(<svg[^>]*>)/, '$1\n  <rect width="40" height="40" rx="8" fill="#25292c" stroke="none"/>');
}
