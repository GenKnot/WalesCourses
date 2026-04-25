import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-back-to-top',
  imports: [CommonModule],
  templateUrl: './back-to-top.html',
  styles: [`
    .progress-wrap {
      position: fixed; right: 30px; bottom: 30px; width: 46px; height: 46px;
      cursor: pointer; display: flex; align-items: center; justify-content: center;
      z-index: 99; opacity: 0; visibility: hidden; transition: all .3s;
    }
    .progress-wrap.active-progress { opacity: 1; visibility: visible; }
  `]
})
export class BackToTop {
  visible = signal(false);

  @HostListener('window:scroll')
  onScroll() {
    this.visible.set(window.scrollY > 300);
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
