# MICHGOLD NAIL LOUNGE

Run locally from this project directory.

```bash
npm install
npm run dev
```

For a production build, run `npm run build`. Use `npm run preview` to preview it.

## Images and videos

The files named `inspiration-*.jpg` in `public/images` are temporary reference images supplied through the Downloads folder. They do not depict work verified as belonging to MICHGOLD. Replace them with business-owned or properly licensed images before publishing. Check permission and attribution requirements for any third-party material.

Service images and gallery entries are listed in `src/data/business.ts`. The homepage hero image is in `src/pages/Pages.tsx`.

Supplied videos are in `public/videos` and their preview images are in `public/images/gallery`. The duplicate nail video was included once. The video with a visible third-party watermark is labeled as inspiration. Check rights for all third-party footage before publishing.

To add a video, place it in `public/videos` and add a gallery entry with a poster image and a `video` path such as `/videos/nail-session.mp4`. Set `source: 'supplied'` for supplied media. The gallery lightbox provides playback controls.
