import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

@Injectable({ providedIn: 'root' })
export class SwiperInit {
  private platformId = inject(PLATFORM_ID);

  initAll(container: HTMLElement) {
    if (!isPlatformBrowser(this.platformId)) return;
    Array.from(container.querySelectorAll<HTMLElement>('.swiper')).forEach(el => {
      const rawConfig = el.getAttribute('data-swiper');
      const config = rawConfig ? JSON.parse(rawConfig) : {};
      new Swiper(el, {
        modules: [Navigation, Pagination, Autoplay],
        ...config,
        navigation: config.navigation ? {
          nextEl: el.querySelector<HTMLElement>('.swiper-button-next'),
          prevEl: el.querySelector<HTMLElement>('.swiper-button-prev'),
        } : false,
        pagination: config.pagination ? {
          el: el.querySelector<HTMLElement>('.swiper-pagination'),
          clickable: true,
        } : false,
      });
    });
  }
}
