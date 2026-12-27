export const watch = (id) => `https://www.youtube.com/watch?v=${id}`
/** A video's picture. mqdefault (320 px) and maxresdefault (1280 px) are true 16:9; hqdefault (480) and sddefault (640) carry black bars. */
export const pic = (id, size = 'maxresdefault') => `https://i.ytimg.com/vi_webp/${id}/${size}.webp`
