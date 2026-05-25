import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Post } from '../models/post.model';
import { Comment } from '../models/comment.model';
import { ApiResponse } from '../models/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class PostsService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000';

  // Signals requeridos
  posts = signal<Post[]>([]);
  search = signal<string>('');
  loading = signal<boolean>(false);

  constructor() { }

  getPosts(): Observable<ApiResponse<Post[]>> {
    this.loading.set(true);
    return this.http.get<ApiResponse<Post[]>>(`${this.apiUrl}/posts`).pipe(
      tap({
        next: (response) => {
          this.posts.set(response.data);
          this.loading.set(false);
        },
        error: () => this.loading.set(false)
      })
    );
  }


  getPost(id: string): Observable<ApiResponse<Post>> {
    console.log('Service getPost llamado con ID:', id);
    return this.http.get<ApiResponse<Post>>(`${this.apiUrl}/posts/${id}`).pipe(
      tap(response => console.log('Service getPost respuesta:', response))
    );
  }

  createPost(post: Partial<Post>): Observable<ApiResponse<Post>> {
    return this.http.post<ApiResponse<Post>>(`${this.apiUrl}/posts`, post);
  }

  updatePost(id: string, post: Partial<Post>): Observable<ApiResponse<Post>> {
    return this.http.put<ApiResponse<Post>>(`${this.apiUrl}/posts/${id}`, post);
  }

  deletePost(id: string): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(`${this.apiUrl}/posts/${id}`);
  }

  getCommentsByPost(postId: string): Observable<ApiResponse<Comment[]>> {
    return this.http.get<ApiResponse<Comment[]>>(`${this.apiUrl}/comments?postId=${postId}`);
  }

  createComment(comment: Partial<Comment>): Observable<ApiResponse<Comment>> {
    return this.http.post<ApiResponse<Comment>>(`${this.apiUrl}/comments`, comment);
  }
}