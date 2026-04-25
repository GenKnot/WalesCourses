import { Component, OnInit, AfterViewInit, ElementRef, ViewChild, inject, PLATFORM_ID, ChangeDetectorRef } from '@angular/core';
import { isPlatformBrowser, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { SwiperInit } from '../../services/swiper-init';

@Component({
  selector: 'app-courses',
  imports: [RouterLink, NgClass, TranslateModule],
  templateUrl: './courses.html',
  styles: ``
})
export class Courses implements OnInit, AfterViewInit {
  @ViewChild('pageContent') pageContent!: ElementRef;
  private swiperInit = inject(SwiperInit);
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);
  private cdr = inject(ChangeDetectorRef);
  activeTab = 'home';
  courses: any[] = [];
  filteredCourses: any[] = [];
  selectedLevel = 'all';

  constructor(public translate: TranslateService) {}

  get lang() {
    return this.translate.currentLang || 'en';
  }

  levelGroups = [
    { id: 'beginner',     labelKey: 'coursesPage.beginner',     cefrs: ['Pre-A1', 'A1'] },
    { id: 'elementary',   labelKey: 'coursesPage.elementary',   cefrs: ['A2', 'A2+'] },
    { id: 'intermediate', labelKey: 'coursesPage.intermediate', cefrs: ['B1', 'B1+'] },
    { id: 'advanced',     labelKey: 'coursesPage.advanced',     cefrs: ['B2'] },
    { id: 'exam',         labelKey: 'coursesPage.examPrep',     cefrs: ['B1–B2'] },
  ];

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.http.get<any>('/data/courses.json').subscribe(data => {
        this.courses = data.courses;
        this.filteredCourses = data.courses;
        this.cdr.detectChanges();
      });
    }
  }

  ngAfterViewInit() {
    this.swiperInit.initAll(this.pageContent.nativeElement);
  }

  filterLevel(level: string) {
    this.selectedLevel = level;
    if (level === 'all') {
      this.filteredCourses = this.courses;
    } else {
      const group = this.levelGroups.find(g => g.id === level);
      this.filteredCourses = this.courses.filter(c => group?.cefrs.includes(c.cefr));
    }
  }

  countForLevel(levelId: string): number {
    const group = this.levelGroups.find(g => g.id === levelId);
    return this.courses.filter(c => group?.cefrs.includes(c.cefr)).length;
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
