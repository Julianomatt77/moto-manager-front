import { Component, inject, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import {DatePipe, DecimalPipe} from '@angular/common';
import { EntretiensService } from '../../services/entretiens/entretiens.service';
import { StorageService } from '../../services/storage/storage.service';
import { ExportService } from '../../services/export/export.service';
import { DialogComponent } from '../../shared/dialog.component';
import { IconComponent } from '../../shared/icon.component';
import { PaginatorComponent } from '../../shared/paginator.component';
import { ConfirmationDialogComponent } from '../../components/confirmation-dialog/confirmation-dialog.component';
import { EntretienFormComponent } from '../../form/entretien-form/entretien-form.component';
import { UploadPopupComponent } from '../../form/upload-popup/upload-popup.component';

@Component({
  selector: 'app-entretien',
  imports: [
    DatePipe,
    DialogComponent,
    IconComponent,
    PaginatorComponent,
    ConfirmationDialogComponent,
    EntretienFormComponent,
    UploadPopupComponent,
    DecimalPipe,
  ],
  templateUrl: './entretien.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EntretienComponent {
  private entretiensService = inject(EntretiensService);
  private storageService = inject(StorageService);
  private exportService = inject(ExportService);

  entretiens = computed(() => this.entretiensService.entretiens.value() ?? []);
  isLoading = computed(() => this.entretiensService.entretiens.isLoading());
  error = computed(() => this.entretiensService.entretiens.error()?.message || null);

  currentPage = signal(0);
  pageSize = signal(10);

  formDialogOpen = signal(false);
  formMode = signal<'add' | 'edit'>('add');
  editTarget = signal<any | null>(null);

  confirmationDialogOpen = signal(false);
  deleteTarget = signal<any | null>(null);

  uploadDialogOpen = signal(false);

  paginatedEntretiens = computed(() => {
    const start = this.currentPage() * this.pageSize();
    return this.entretiens().slice(start, start + this.pageSize());
  });

  user = this.storageService.getUser();

  onPageChange(page: number): void {
    this.currentPage.set(page);
  }

  openAddDialog(): void {
    this.formMode.set('add');
    this.editTarget.set(null);
    this.formDialogOpen.set(true);
  }

  openEditDialog(entretien: any): void {
    this.formMode.set('edit');
    this.editTarget.set(entretien);
    this.formDialogOpen.set(true);
  }

  onFormSaved(): void {
    this.formDialogOpen.set(false);
  }

  onFormCancelled(): void {
    this.formDialogOpen.set(false);
  }

  openDeleteConfirmation(entretien: any): void {
    this.deleteTarget.set(entretien);
    this.confirmationDialogOpen.set(true);
  }

  async onDeleteConfirmed(): Promise<void> {
    const target = this.deleteTarget();
    if (!target) return;
    await this.entretiensService.delete(target.id);
    this.confirmationDialogOpen.set(false);
    this.deleteTarget.set(null);
  }

  onDeleteCancelled(): void {
    this.confirmationDialogOpen.set(false);
    this.deleteTarget.set(null);
  }

  openUploadDialog(): void {
    this.uploadDialogOpen.set(true);
  }

  onUploadSaved(): void {
    this.uploadDialogOpen.set(false);
  }

  onUploadCancelled(): void {
    this.uploadDialogOpen.set(false);
  }

  onPageSizeChange(size: number): void {
    this.pageSize.set(size);
    this.currentPage.set(0);
  }

  async exportCsv(): Promise<void> {
    const blob = await this.exportService.exportEntretiens();
    this.exportService.downloadBlob(blob, 'entretiens');
  }
}
