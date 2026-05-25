import { Routes } from '@angular/router';
import { PostListComponent } from './features/posts/pages/post-list/post-list.component';
import { PostFormComponent } from './features/posts/components/post-form/post-form.component';
import { PostDetailComponent } from './features/posts/pages/post-detail/post-detail.component';

export const routes: Routes = [
  { path: '', redirectTo: '/posts', pathMatch: 'full' },
  { path: 'posts', component: PostListComponent },
  { path: 'posts/create', component: PostFormComponent },
  { path: 'posts/edit/:id', component: PostFormComponent },
  { path: 'posts/:id', component: PostDetailComponent },
  { path: '**', redirectTo: '/posts' }
];