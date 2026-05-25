import { Component, inject, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { PostsService } from '../../services/posts.service';
import { ErrorService } from '../../../../core/services/error.service';
import { Post } from '../../../../core/models/post.model';
import { Comment } from '../../../../core/models/comment.model';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ButtonDirective } from "primeng/button";
import { TableModule } from 'primeng/table';
// import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    DatePipe,
    ProgressSpinnerModule,    
    TableModule,
    // ButtonModule,
    TooltipModule,
    ToastModule,
    ConfirmDialogModule,
    InputTextModule
],
  templateUrl: './post-detail.component.html',
  styles: [`
    .comment-item {
      transition: all 0.2s ease;
      background-color: #fafafa;
    }
    .comment-item:hover {
      background-color: #f0f0f0;
    }
  `]
})
export class PostDetailComponent implements OnInit, OnDestroy {
  private postsService = inject(PostsService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private errorService = inject(ErrorService);
  private cdr = inject(ChangeDetectorRef);

  post: Post | null = null;
  comments: Comment[] = [];
  loading: boolean = true; // Inicializar como true
  isSubmittingComment = false;
  postId = '';
  errorMessage: string = '';

  commentForm: FormGroup;
  private errorSubscription: any;

  constructor() {
    this.commentForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      body: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  ngOnInit() {
    this.postId = this.route.snapshot.params['id'];
    console.log('Post ID:', this.postId);
    this.loadPost();
    this.loadComments();
    
    this.errorSubscription = this.errorService.error$.subscribe(msg => {
      if (msg) {
        this.errorMessage = msg;
        setTimeout(() => this.clearError(), 5000);
        this.cdr.detectChanges();
      }
    });
  }

  ngOnDestroy() {
    if (this.errorSubscription) {
      this.errorSubscription.unsubscribe();
    }
  }

  loadPost() {
    this.loading = true;
    this.cdr.detectChanges();
    console.log('Cargando post...');
    
    this.postsService.getPost(this.postId).subscribe({
      next: (response) => {
        console.log('Respuesta post:', response);
        if (response.success && response.data) {
          this.post = response.data;
        } else {
          this.errorMessage = 'No se encontró el post';
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error:', error);
        this.loading = false;
        this.errorMessage = error.error?.message || 'No se pudo cargar el post';
        this.cdr.detectChanges();
      }
    });
  }

  loadComments() {
    this.postsService.getCommentsByPost(this.postId).subscribe({
      next: (response) => {
        console.log('Respuesta comentarios:', response);
        if (response.success && response.data) {
          this.comments = response.data;
        }
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error cargando comentarios:', error);
        this.cdr.detectChanges();
      }
    });
  }

  createComment() {
    if (this.commentForm.invalid) {
      Object.keys(this.commentForm.controls).forEach(key => {
        this.commentForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.isSubmittingComment = true;
    const commentData = {
      ...this.commentForm.value,
      postId: this.postId
    };

    this.postsService.createComment(commentData).subscribe({
      next: () => {
        this.commentForm.reset();
        this.loadComments();
        this.isSubmittingComment = false;
        this.errorMessage = '';
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.isSubmittingComment = false;
        this.errorMessage = error.error?.message || 'No se pudo crear el comentario';
        this.cdr.detectChanges();
      }
    });
  }

  deleteComment(commentId: string) {
    if (confirm('¿Estás seguro de eliminar este comentario?')) {
      this.postsService.deleteComment(commentId).subscribe({
        next: () => {
          this.loadComments();
          this.cdr.detectChanges();
        },
        error: (error) => {
          this.errorMessage = error.error?.message || 'No se pudo eliminar el comentario';
          this.cdr.detectChanges();
        }
      });
    }
  }

  deletePost() {
    if (confirm('¿Estás seguro de eliminar este post? También se eliminarán todos sus comentarios.')) {
      this.postsService.deletePost(this.postId).subscribe({
        next: () => {
          this.router.navigate(['/posts']);
        },
        error: (error) => {
          this.errorMessage = error.error?.message || 'No se pudo eliminar el post';
          this.cdr.detectChanges();
        }
      });
    }
  }

  clearError() {
    this.errorMessage = '';
    this.errorService.clearError();
    this.cdr.detectChanges();
  }
}