# Bir dakika ara.

Cem Burak Engin'in sistem yönetimi, sunucular, veritabanları ve günlük teknik sorunlar üzerine eski WordPress yazılarından oluşturulmuş sade teknik not arşivi.

## Yerel çalışma

Node.js 22.13 veya üzeri gerekir.

```bash
pnpm install
pnpm run dev
```

Üretim derlemesi:

```bash
pnpm run build
```

Cloudflare Pages için statik derleme:

```bash
pnpm run build:static
```

Cloudflare Pages ayarları:

- Build command: `pnpm run build:static`
- Build output directory: `out`
- Production branch: `main`

Site kaynakları `app/`, makaleler `app/posts.json`, görseller ise `public/uploads/` altında bulunur.
