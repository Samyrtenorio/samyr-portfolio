import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';
import { ThemeService } from './theme';

/**
 * Fundo animado: partículas que lembram um espaço vetorial de embeddings.
 * Roda fora do ciclo de change detection (é só canvas), então não custa nada ao Angular.
 */
@Component({
  selector: 'app-background',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<canvas #field id="field"></canvas><div #glow class="cursor"></div>`,
})
export class Background {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('field');
  private readonly glow = viewChild.required<ElementRef<HTMLDivElement>>('glow');

  constructor() {
    const destroyRef = inject(DestroyRef);
    const theme = inject(ThemeService).theme;

    afterNextRender(() => {
      const cv = this.canvas().nativeElement;
      const ctx = cv.getContext('2d')!;
      const glow = this.glow().nativeElement;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let w = 0, h = 0, mx = -999, my = -999, raf = 0;
      let pts: { x: number; y: number; vx: number; vy: number; c: boolean }[] = [];

      const resize = () => {
        w = innerWidth; h = innerHeight;
        cv.width = w * dpr; cv.height = h * dpr;
        cv.style.width = w + 'px'; cv.style.height = h + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const n = Math.min(110, Math.floor((w * h) / 14000));
        pts = Array.from({ length: n }, () => ({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25, c: Math.random() < 0.18,
        }));
      };
      const move = (e: MouseEvent) => {
        mx = e.clientX; my = e.clientY;
        glow.style.left = mx + 'px'; glow.style.top = my + 'px';
      };

      const draw = () => {
        ctx.clearRect(0, 0, w, h);
        const light = theme() === 'light';
        for (const p of pts) {
          if (!reduced) { p.x += p.vx; p.y += p.vy; }
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
          const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy);
          if (d < 140 && d > 0) { p.x += (dx / d) * 0.8; p.y += (dy / d) * 0.8; }
        }
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < 120) {
              ctx.strokeStyle = `rgba(${light ? '110,90,230' : '143,123,255'},${(1 - d / 120) * (light ? 0.22 : 0.16)})`;
              ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
            }
          }
        }
        for (const p of pts) {
          ctx.fillStyle = p.c ? (light ? 'rgba(90,140,0,.75)' : 'rgba(200,255,61,.8)') : (light ? 'rgba(20,24,32,.25)' : 'rgba(238,240,243,.35)');
          ctx.beginPath(); ctx.arc(p.x, p.y, p.c ? 1.8 : 1.2, 0, 7); ctx.fill();
        }
        raf = requestAnimationFrame(draw);
      };

      resize();
      addEventListener('resize', resize);
      addEventListener('mousemove', move);
      raf = requestAnimationFrame(draw);

      destroyRef.onDestroy(() => {
        cancelAnimationFrame(raf);
        removeEventListener('resize', resize);
        removeEventListener('mousemove', move);
      });
    });
  }
}
