import {Component, input, output, ChangeDetectionStrategy} from '@angular/core';

@Component({
  selector: 'app-toggle',
  template: `
    <label class="inline-flex items-center gap-2 cursor-pointer">
      <input type="checkbox"
             [checked]="checked()"
             [disabled]="disabled()"
             (change)="changed.emit(!checked())"
             class="sr-only peer" />
      <div class="relative h-6 w-11 rounded-full bg-white/15 transition-colors duration-200 peer peer-checked:bg-primary peer-disabled:opacity-50">
        <div class="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-md transition-transform duration-200 peer-checked:translate-x-5"></div>
      </div>
      <ng-content />
    </label>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ToggleComponent {
  checked = input(false);
  disabled = input(false);
  changed = output<boolean>();
}
