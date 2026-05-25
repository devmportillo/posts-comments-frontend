import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PostsService } from '../../services/posts.service';
import { ErrorService } from '../../../../core/services/error.service';
import { TruncatePipe } from '../../../../shared/pipes/truncate.pipe';
import { HighlightDirective } from './../../../../shared/directives/hightlight.directive';


// PrimeNG imports
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { InputTextModule } from 'primeng/inputtext';
import { ConfirmationService, MessageService } from 'primeng/api';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    TableModule,
    ButtonModule,
    TooltipModule,
    ToastModule,
    ConfirmDialogModule,
    ProgressSpinnerModule,
    InputTextModule
],
  providers: [ConfirmationService, MessageService],
  templateUrl: './post-list.component.html',
  styles: [`
    .spinner-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(255, 255, 255, 0.8);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 9999;
    }
    .cuadro {
      padding: 1rem;
      border-bottom: 1px solid #e9ecef;
    }
    .button-container {
      display: flex;
      justify-content: flex-end;
    }
    .custom-button .p-button {
      background-color: #DC0814 !important;
      border-color: #DC0814 !important;
      height: 41px;
    }
    .custom-button .p-button:hover {
      background-color: #f40505 !important;
    }
    .second-btn .p-button {
      background: #28a745 !important;
      border-color: #28a745 !important;
      margin-right: 0.5rem;
    }
    .editar-btn .p-button {
      background: #ffc107 !important;
      border-color: #ffc107 !important;
      margin-right: 0.5rem;
    }
    .eliminar-btn .p-button {
      background: #dc3545 !important;
      border-color: #dc3545 !important;
    }
  `]
})
export class PostListComponent implements OnInit, OnDestroy {
  postsService = inject(PostsService);
  errorService = inject(ErrorService);
  private confirmationService = inject(ConfirmationService);
  private messageService = inject(MessageService);
  
  private errorSubscription: any;

  ngOnInit() {
    this.postsService.loadPosts();
    
    this.errorSubscription = this.errorService.error$.subscribe(msg => {
      if (msg) {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: msg });
      }
    });
  }

  ngOnDestroy() {
    if (this.errorSubscription) {
      this.errorSubscription.unsubscribe();
    }
  }

  onSearchInput(event: Event) {
    const input = event.target as HTMLInputElement;
    this.postsService.search.set(input.value);
  }

  deletePost(id: string, title: string) {
    this.confirmationService.confirm({
      message: `¿Estás seguro de eliminar el post "${title}"?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí, eliminar',
      rejectLabel: 'Cancelar',
      accept: () => {
        this.postsService.deletePost(id).subscribe({
          next: () => {
            this.messageService.add({ 
              severity: 'success', 
              summary: 'Éxito', 
              detail: 'Post eliminado correctamente' 
            });
          },
          error: () => {
            this.messageService.add({ 
              severity: 'error', 
              summary: 'Error', 
              detail: 'No se pudo eliminar el post' 
            });
          }
        });
      }
    });
  }
}