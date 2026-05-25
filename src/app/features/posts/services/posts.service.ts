import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Post } from '../../../core/models/post.model';
import { Comment } from '../../../core/models/comment.model';
import { ApiResponse } from '../../../core/models/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class PostsService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000';

  // Signals requeridos por la prueba técnica
  posts = signal<Post[]>([]);
  search = signal<string>('');
  loading = signal<boolean>(false);
  
  // Computed para filtrar posts por búsqueda
  filteredPosts = computed(() => {
    const searchTerm = this.search().toLowerCase();
    if (!searchTerm) return this.posts();
    return this.posts().filter(post => 
      post.title.toLowerCase().includes(searchTerm)
    );
  });

  // Cargar todos los posts
  loadPosts(): void {
    this.loading.set(true);
    this.http.get<ApiResponse<Post[]>>(`${this.apiUrl}/posts`).pipe(
      tap({
        next: (response) => {
          if (response.success && response.data) {
            this.posts.set(response.data);
          }
          this.loading.set(false);
        },
        error: (error) => {
          console.error('Error loading posts:', error);
          this.loading.set(false);
          this.posts.set([]);
        }
      })
    ).subscribe();
  }

  // Obtener un post por ID
  getPost(id: string): Observable<ApiResponse<Post>> {
    return this.http.get<ApiResponse<Post>>(`${this.apiUrl}/posts/${id}`);
  }

  // Crear un post
  createPost(post: Partial<Post>): Observable<ApiResponse<Post>> {
    return this.http.post<ApiResponse<Post>>(`${this.apiUrl}/posts`, post).pipe(
      tap(() => this.loadPosts())
    );
  }

  // Actualizar un post
  updatePost(id: string, post: Partial<Post>): Observable<ApiResponse<Post>> {
    return this.http.put<ApiResponse<Post>>(`${this.apiUrl}/posts/${id}`, post).pipe(
      tap(() => this.loadPosts())
    );
  }

  // Eliminar un post
  deletePost(id: string): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(`${this.apiUrl}/posts/${id}`).pipe(
      tap(() => this.loadPosts())
    );
  }

  // Obtener comentarios de un post
  getCommentsByPost(postId: string): Observable<ApiResponse<Comment[]>> {
    return this.http.get<ApiResponse<Comment[]>>(`${this.apiUrl}/comments?postId=${postId}`);
  }

  // Crear un comentario
  createComment(comment: Partial<Comment>): Observable<ApiResponse<Comment>> {
    return this.http.post<ApiResponse<Comment>>(`${this.apiUrl}/comments`, comment);
  }

  // Eliminar un comentario
  deleteComment(id: string): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(`${this.apiUrl}/comments/${id}`);
  }
}