// Últimas publicaciones de Instagram, solo en el servidor.
//
// El sitio es estático (GitHub Pages): las publicaciones se leen al construir la página.
// Con INSTAGRAM_ACCESS_TOKEN (token de larga duración de la API de Instagram, guardado como
// secreto del repositorio) se muestran las reales; el flujo de despliegue reconstruye el sitio
// cada día para mantenerlas al día. Sin token, o si Instagram falla, se muestran las
// publicaciones fijas de abajo: la página nunca se rompe ni falla el build.

export type InstagramPost = {
  id: string;
  image: string;
  caption: string;
  permalink: string;
  isVideo: boolean;
};

const TIMEOUT_MS = 5000;

// Respaldo: publicaciones seleccionadas (imágenes en Cloudinary).
export const FALLBACK_POSTS: InstagramPost[] = [
  { id: 'DVEZ8AACZ1J', image: 'https://res.cloudinary.com/dwhbqktyy/image/upload/v1777001191/SaveClip.App_641241086_17856526131616497_21585724097976483_n_vidbhu.jpg', caption: 'Publicación de Maíz Tostáo en Instagram', permalink: 'https://www.instagram.com/p/DVEZ8AACZ1J/', isVideo: false },
  { id: 'DUts_j5ERch', image: 'https://res.cloudinary.com/dwhbqktyy/image/upload/v1777001253/SaveClip.App_629264123_18064688300644100_1353939720271493304_n_gmjsuo.jpg', caption: 'Publicación de Maíz Tostáo en Instagram', permalink: 'https://www.instagram.com/p/DUts_j5ERch/', isVideo: false },
  { id: 'DORISJ8kSVh', image: 'https://res.cloudinary.com/dwhbqktyy/image/upload/v1777001434/SaveClip.App_541556304_18046621523644100_8773017557661155932_n_vudura.jpg', caption: 'Reel de Maíz Tostáo en Instagram', permalink: 'https://www.instagram.com/reel/DORISJ8kSVh/', isVideo: true },
  { id: 'DN58nD3kQZF', image: 'https://res.cloudinary.com/dwhbqktyy/image/upload/v1777001630/SaveClip.App_539440410_18045644945644100_9010201564138883741_n_isyoit.jpg', caption: 'Publicación de Maíz Tostáo en Instagram', permalink: 'https://www.instagram.com/p/DN58nD3kQZF/', isVideo: false },
  { id: 'DMszVT_sQEV', image: 'https://res.cloudinary.com/dwhbqktyy/image/upload/v1777001775/SaveClip.App_524651681_765827495811133_7384363894445476023_n_rdeqfs.jpg', caption: 'Reel de Maíz Tostáo en Instagram', permalink: 'https://www.instagram.com/reel/DMszVT_sQEV/', isVideo: true },
  { id: 'DMbvyZKMdou', image: 'https://res.cloudinary.com/dwhbqktyy/image/upload/v1777001966/SaveClip.App_523394222_18041578520644100_2615361667120338567_n-1_ou5nwj.webp', caption: 'Publicación de Maíz Tostáo en Instagram', permalink: 'https://www.instagram.com/p/DMbvyZKMdou/', isVideo: false },
];

type GraphMedia = {
  id: string;
  caption?: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
};

export async function getLatestInstagramPosts(limit = 6): Promise<{ posts: InstagramPost[]; live: boolean }> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  const fallback = { posts: FALLBACK_POSTS.slice(0, limit), live: false };
  if (!token) return fallback;

  const url = new URL('https://graph.instagram.com/me/media');
  url.searchParams.set('fields', 'id,caption,media_type,media_url,thumbnail_url,permalink');
  url.searchParams.set('limit', String(limit));
  url.searchParams.set('access_token', token);

  try {
    const res = await fetch(url, {
      cache: 'no-store',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      console.warn(`[instagram] respuesta ${res.status}; se usan las publicaciones de respaldo`);
      return fallback;
    }
    const json = (await res.json()) as { data?: GraphMedia[] };
    const posts = (json.data ?? [])
      .map((m): InstagramPost | null => {
        const image = m.media_type === 'VIDEO' ? m.thumbnail_url : m.media_url;
        if (!image) return null;
        return {
          id: m.id,
          image,
          caption: m.caption?.split('\n')[0]?.slice(0, 120) || 'Publicación de Maíz Tostáo en Instagram',
          permalink: m.permalink,
          isVideo: m.media_type === 'VIDEO',
        };
      })
      .filter((p): p is InstagramPost => p !== null)
      .slice(0, limit);
    return posts.length ? { posts, live: true } : fallback;
  } catch (err) {
    console.warn('[instagram] no se pudo consultar; se usan las publicaciones de respaldo', err);
    return fallback;
  }
}
