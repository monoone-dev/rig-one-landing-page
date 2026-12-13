export function lifetime(signal) {
  function observe(observer, element, options) {
    observer.observe(element, options)
    signal.addEventListener('abort', () => observer.disconnect(), { once: true })
  }
  return observe
}
