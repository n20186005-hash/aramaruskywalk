import type { APIRoute } from 'astro';
import { getWeather, WEATHER_CACHE_TTL } from '../../lib/weather';

/** 该路由在服务端按需执行，不参与静态预渲染 */
export const prerender = false;

export const GET: APIRoute = async () => {
  const payload = await getWeather();

  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': `public, max-age=300, s-maxage=${WEATHER_CACHE_TTL}, stale-while-revalidate=86400`,
      'X-Robots-Tag': 'noindex, nofollow',
      'X-Content-Type-Options': 'nosniff',
    },
  });
};
