/** Recognizes HTTP(S) image URLs and root-relative image paths. */
export function isImageSource(value: string) {
  return /^https?:\/\//i.test(value) || /^\/(?!\/)/.test(value)
}
