import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, CommonModule, TranslateModule],
  templateUrl: './header.html',
  styles: [`
    .header--sticky.sticky { position: fixed !important; top: 0; width: 100%; z-index: 999; box-shadow: 0px 7px 18px #1810100d; }
  `]
})
export class Header {
  menuOpen = false;
  isSticky = false;

  languages = [
    { code: 'en', label: 'English', flag: 'gb' },
    { code: 'fr', label: 'Français', flag: 'fr' },
    { code: 'zh-CN', label: '简体中文', flag: 'cn' },
    { code: 'zh-TW', label: '繁體中文', flag: 'tw' },
    { code: 'es', label: 'Español', flag: 'es' },
    { code: 'ja', label: '日本語', flag: 'jp' },
    { code: 'ko', label: '한국어', flag: 'kr' }
  ];

  constructor(public translate: TranslateService) {
    translate.addLangs(['en', 'fr', 'zh-CN', 'zh-TW', 'es', 'ja', 'ko']);
    translate.setDefaultLang('en');
    translate.use('en');
  }

  get currentLang() {
    return this.languages.find(l => l.code === this.translate.currentLang) ?? this.languages[0];
  }

  switchLang(code: string) {
    this.translate.use(code);
  }

  toggleMenu() { this.menuOpen = !this.menuOpen; }
  closeMenu() { this.menuOpen = false; }

  @HostListener('window:scroll')
  onScroll() {
    this.isSticky = window.scrollY > 10;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('#side-bar') && !target.closest('#menu-btn')) {
      this.menuOpen = false;
    }
  }
}
