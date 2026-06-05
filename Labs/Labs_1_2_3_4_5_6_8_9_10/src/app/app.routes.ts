import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { AboutComponent } from './about/about';
import { ContactComponent } from './contact/contact';
import { NotFoundComponent } from './not-found/not-found';
import { CoursesComponent } from './courses/courses.component';
import { AuthComponent } from './auth/auth.component';
import { FeedbackComponent } from './feedback/feedback.component';
import { ApiTestComponent } from './api-test/api-test.component';
import { PipesDemoComponent } from './pipes-demo/pipes-demo.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'courses', component: CoursesComponent },
  { path: 'auth', component: AuthComponent },
  { path: 'feedback', component: FeedbackComponent },
  { path: 'api', component: ApiTestComponent },
  { path: 'pipes', component: PipesDemoComponent },
  { path: '404', component: NotFoundComponent },
  { path: '**', redirectTo: '/404' }
];