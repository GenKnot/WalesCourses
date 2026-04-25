import { Directive, ElementRef, inject, Input, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({ selector: '[appCounter]' })
export class Counter implements OnInit {
  @Input() appCounter = 0;
  private el = inject(ElementRef);
  private platformId = inject(PLATFORM_ID);

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateCount();
          observer.unobserve(this.el.nativeElement);
        }
      });
    }, { threshold: 0.5 });
    observer.observe(this.el.nativeElement);
  }

  private animateCount() {
    const target = this.appCounter;
    const duration = 2000;
    const step = 50;
    const increment = target / (duration / step);
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      this.el.nativeElement.textContent = Math.floor(current).toLocaleString();
    }, step);
  }
}
