// Cloudflare Pages Function: 在边缘将根路径 / 永久（302）重定向到默认语言 /ko/（韩语）
// 比 public/_redirects 更可靠，因为它会在静态 index.html 之前拦截请求。
export const onRequest = () => {
  return new Response(null, {
    status: 302,
    headers: {
      Location: '/ko/',
    },
  });
};
