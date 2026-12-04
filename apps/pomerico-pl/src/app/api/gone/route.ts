// 410 Gone for old WordPress URLs removed on purpose (rewritten here from next.config.ts).
export function GET() {
  return new Response("410 Gone", {
    status: 410,
    headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" },
  });
}
