import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PostsService } from '../../services/posts.service';
import { ProgressSpinnerModule } from 'primeng/progressspinner';

@Component({
  selector: 'app-post-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, ProgressSpinnerModule],
  templateUrl: './post-form.component.html',
  styles: []
})
export class PostFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private postsService = inject(PostsService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  postForm: FormGroup;
  isEditMode = false;
  postId = '';
  loading = true;
  isSubmitting = false;
  errorMessage = '';

  constructor() {
    this.postForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      body: ['', [Validators.required, Validators.minLength(10)]],
      author: ['', [Validators.required]]
    });
  }

  ngOnInit() {
    this.postId = this.route.snapshot.params['id'];
    this.isEditMode = !!this.postId;
    console.log('==== POST FORM INIT ====');
    console.log('Edit Mode:', this.isEditMode);
    console.log('Post ID:', this.postId);

    if (this.isEditMode) {
      this.loadPost();
    } else {
      console.log('Modo creación, loading = false');
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  loadPost() {
    console.log('loadPost - loading = true');
    this.loading = true;
    this.cdr.detectChanges();
    
    console.log('Llamando a API getPost...');
    this.postsService.getPost(this.postId).subscribe({
      next: (response) => {
        console.log('Respuesta recibida:', response);
        console.log('response.success:', response.success);
        console.log('response.data:', response.data);
        
        if (response.success && response.data) {
          console.log('Valores a actualizar:', {
            title: response.data.title,
            body: response.data.body,
            author: response.data.author
          });
          
          this.postForm.patchValue({
            title: response.data.title,
            body: response.data.body,
            author: response.data.author
          });
          
          console.log('Formulario después de patch:', this.postForm.value);
        } else {
          console.error('No se encontraron datos');
          this.errorMessage = 'No se encontró el post';
        }
        
        console.log('Setting loading = false');
        this.loading = false;
        this.cdr.detectChanges();
        console.log('loading ahora es:', this.loading);
      },
      error: (error) => {
        console.error('Error en la petición:', error);
        this.loading = false;
        this.errorMessage = error.error?.message || 'No se pudo cargar el post';
        this.cdr.detectChanges();
      }
    });
  }

  onSubmit() {
    if (this.postForm.invalid) {
      Object.keys(this.postForm.controls).forEach(key => {
        this.postForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.isSubmitting = true;
    const postData = this.postForm.value;

    const request = this.isEditMode
      ? this.postsService.updatePost(this.postId, postData)
      : this.postsService.createPost(postData);

    request.subscribe({
      next: () => {
        this.isSubmitting = false;
        this.router.navigate(['/posts']);
      },
      error: (error) => {
        this.isSubmitting = false;
        this.errorMessage = error.error?.message || 'Error al guardar el post';
      }
    });
  }

  resetForm() {
    this.postForm.reset({
      title: '',
      body: '',
      author: ''
    });
  }

  clearError() {
    this.errorMessage = '';
  }
}