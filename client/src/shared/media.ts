export function isImageSource(value: string) {
  return /^https?:\/\//i.test(value) || /^\/(?!\/)/.test(value)
}
