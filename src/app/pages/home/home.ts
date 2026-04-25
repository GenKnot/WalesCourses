import { Component, OnInit, AfterViewInit, ElementRef, ViewChild, inject, PLATFORM_ID, ChangeDetectorRef } from '@angular/core';
import { isPlatformBrowser, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { SwiperInit } from '../../services/swiper-init';

@Component({
  selector: 'app-home',
  imports: [RouterLink, NgClass, TranslateModule],
  templateUrl: './home.html',
  styles: ``
})
export class Home implements OnInit, AfterViewInit {
  @ViewChild('pageContent') pageContent!: ElementRef;
  private swiperInit = inject(SwiperInit);
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);
  private cdr = inject(ChangeDetectorRef);
  courses: any[] = [];
  openFaq: number | null = null;

  constructor(public translate: TranslateService) {}

  get lang() {
    return this.translate.currentLang || 'en';
  }

  toggleFaq(i: number) {
    this.openFaq = this.openFaq === i ? null : i;
  }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.http.get<any>('/data/courses.json').subscribe(data => {
        this.courses = data.courses;
        this.cdr.detectChanges();
      });
    }
  }

  ngAfterViewInit() {
    this.swiperInit.initAll(this.pageContent.nativeElement);
  }

  cefrClass(cefr: string): string {
    if (['Pre-A1','A1'].includes(cefr)) return 'cefr-beginner';
    if (['A2','A2+'].includes(cefr)) return 'cefr-elementary';
    if (['B1','B1+'].includes(cefr)) return 'cefr-intermediate';
    if (cefr === 'B2') return 'cefr-advanced';
    if (cefr === 'B1–B2') return 'cefr-exam';
    return '';
  }
}
