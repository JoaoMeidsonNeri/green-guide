import { Routes } from '@angular/router';
import { Guide } from './components/guide/guide';
import { Quiz } from './components/quiz/quiz';

export const routes: Routes = [
    { path: '', redirectTo: 'guide', pathMatch: 'full' },
    { path: 'guide', component: Guide },
    { path: 'quiz', component: Quiz }
];
