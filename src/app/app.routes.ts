import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Events } from './pages/events/events';
import { EventDetails } from './pages/event-details/event-details';
import { Courses } from './pages/courses/courses';
import { CourseDetails } from './pages/course-details/course-details';
import { Blog } from './pages/blog/blog';
import { BlogDetails } from './pages/blog-details/blog-details';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'events', component: Events },
  { path: 'events/:id', component: EventDetails },
  { path: 'courses', component: Courses },
  { path: 'courses/:id', component: CourseDetails },
  { path: 'blog', component: Blog },
  { path: 'blog/:id', component: BlogDetails },
  { path: '**', redirectTo: '' },
];
