const at = 'https://mir-s3-cdn-cf.behance.net/project_modules/'
/** A photo from one of his Behance galleries: the last two parts of its address, like '1400_webp/abc.jpg'. */
export const photo = (path) => at + path
/** The same photo 600 px wide. */
export const small = (path) => at + path.replace(/^[^/]+/, 'disp_webp')
