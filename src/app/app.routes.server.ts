import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: 'events/:id', renderMode: RenderMode.Server },
  { path: 'courses/:id', renderMode: RenderMode.Server },
  { path: 'blog/:id', renderMode: RenderMode.Server },
  { path: '**', renderMode: RenderMode.Prerender },
];
