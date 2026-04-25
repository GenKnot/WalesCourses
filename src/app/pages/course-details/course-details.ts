import { Component, OnInit, inject, PLATFORM_ID, ChangeDetectorRef } from '@angular/core';
import { isPlatformBrowser, NgClass } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-course-details',
  imports: [RouterLink, NgClass, TranslateModule],
  templateUrl: './course-details.html',
  styles: ``
})
export class CourseDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);
  private cdr = inject(ChangeDetectorRef);
  course: any = null;
  courses: any[] = [];
  openAccordion: number | null = 0;

  constructor(public translate: TranslateService) {}

  get lang() {
    return this.translate.currentLang || 'en';
  }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.http.get<any>('/data/courses.json').subscribe(data => {
        this.courses = data.courses;
        const id = Number(this.route.snapshot.paramMap.get('id'));
        this.course = this.courses.find(c => c.id === id);
        this.cdr.detectChanges();
      });
    }
  }

  toggleAccordion(i: number) {
    this.openAccordion = this.openAccordion === i ? null : i;
  }

  cefrClass(cefr: string): string {
    if (['Pre-A1', 'A1'].includes(cefr)) return 'cefr-beginner';
    if (['A2', 'A2+'].includes(cefr)) return 'cefr-elementary';
    if (['B1', 'B1+'].includes(cefr)) return 'cefr-intermediate';
    if (cefr === 'B2') return 'cefr-advanced';
    if (cefr === 'B1–B2') return 'cefr-exam';
    return '';
  }
}
