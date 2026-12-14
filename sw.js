const root = new URL("./", self.location.href);
const cacheName = "personal-os-" + root.pathname + "-c625000fe5d8e8a8";
const files = ["_next/static/chunks/2c263b5a-82e14133c91d5a5f.js","_next/static/chunks/387.b486e5600dfa16f8.js","_next/static/chunks/446.9f3b84c08c540e01.js","_next/static/chunks/570-f9784ecf4b74e7dc.js","_next/static/chunks/75504863-dc26b82bac0243fd.js","_next/static/chunks/87c73c54-7de17313bb228ca3.js","_next/static/chunks/968-6e97d5a3e00d149a.js","_next/static/chunks/framework-86d3b250d278cea9.js","_next/static/chunks/main-app-bead1ed17d04f46d.js","_next/static/chunks/main-b93f571ce59abfe6.js","_next/static/chunks/polyfills-42372ed130431b0a.js","_next/static/chunks/webpack-ce5bcda92469abb4.js","_next/static/css/8402e4fa12ea1134.css","_next/static/f1lACw3DZltV0nmzNDhki/_buildManifest.js","_next/static/f1lACw3DZltV0nmzNDhki/_ssgManifest.js","_next/static/chunks/app/layout-654111a98ce0c1f1.js","_next/static/chunks/app/page-99b6cff5b72a07cc.js","_next/static/chunks/app/_global-error/page-327b769f8d5a8082.js","_next/static/chunks/app/_not-found/page-74fef37172e77355.js","_next/static/chunks/next/dist/client/components/builtin/app-error-327b769f8d5a8082.js","_next/static/chunks/next/dist/client/components/builtin/forbidden-327b769f8d5a8082.js","_next/static/chunks/next/dist/client/components/builtin/global-error-e2a0d538790e4078.js","_next/static/chunks/next/dist/client/components/builtin/not-found-327b769f8d5a8082.js","_next/static/chunks/next/dist/client/components/builtin/unauthorized-327b769f8d5a8082.js",
  "./",
  "mountains.svg",
  "192.png",
  "512.png",
  "manifest.webmanifest",
];
self.addEventListener("install", (event) =>
  event.waitUntil(
    (async () => {
      const cache = await caches.open(cacheName);
      await cache.addAll(files.map((f) => new URL(f, root).href));
      await self.skipWaiting();
    })(),
  ),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys())
        if (
          name.startsWith("personal-os-" + root.pathname + "-") &&
          name !== cacheName
        )
          await caches.delete(name);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (url.searchParams.has("code")) return;
  if (!url.href.startsWith(root.href) || event.request.method !== "GET") return;
  if (
    event.request.mode !== "navigate" &&
    !url.pathname.startsWith(root.pathname + "_next/static/") &&
    !files.includes(url.pathname.slice(root.pathname.length))
  )
    return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(cacheName);
      try {
        const response = await fetch(event.request);
        if (response.ok) await cache.put(event.request, response.clone());
        return response;
      } catch {
        return (await cache.match(event.request)) || Response.error();
      }
    })(),
  );
});
