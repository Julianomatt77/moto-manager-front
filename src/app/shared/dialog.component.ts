import {Component, input, output, ChangeDetectionStrategy} from '@angular/core';
import {IconComponent} from './icon.component';

@Component({
  selector: 'app-dialog',
  imports: [IconComponent],
  template: `
    @if (isOpen()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="fixed inset-0 bg-black/60 backdrop-blur-md" (click)="close.emit()"></div>
        <div class="surface relative z-50 max-h-[90vh] w-full overflow-y-auto p-6 m-4 backdrop-blur-2xl"
             [class.max-w-lg]="!wide()"
             [class.max-w-3xl]="wide()"
             (click)="$event.stopPropagation()">
          <button (click)="close.emit()"
                  class="absolute right-4 top-4 rounded-full p-1.5 text-text-muted transition-colors duration-200 hover:bg-white/10 hover:text-text cursor-pointer"
                  type="button"
                  title="Fermer">
            <app-icon name="close" />
          </button>
          <div class="pr-8">
            <ng-content />
          </div>
        </div>
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DialogComponent {
  isOpen = input(false);
  close = output<void>();
  wide = input(false);
}
