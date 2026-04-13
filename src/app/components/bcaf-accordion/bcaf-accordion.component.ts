import { CommonModule } from '@angular/common';
import { Component, Input, ViewEncapsulation } from '@angular/core';
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';

type State = 'success' | 'warning' | 'loading' | '';

@Component({
  selector: 'app-bcaf-accordion',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bcaf-accordion.component.html',
  styleUrl: './bcaf-accordion.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class BcafAccordionComponent {
  @Input() oneAtTime: boolean = true;
  @Input() theme: any;
}

@Component({
  selector: 'ac-group',
  standalone: true,
  template: `<div class="mb-3">
    <div class="ac-title" (click)="toggleContent($event)">
      <span class="mr-2">{{ title }}</span>
      <img class="ac-icon rotate" *ngIf="state === 'loading'" src="assets/icons/btn-loader-32.png" />
      <img class="ac-icon" *ngIf="state === 'success'" src="assets/icons/complete-circle.svg" />
      <img class="ac-icon" *ngIf="state === 'warning'" src="assets/icons/warning-circle.svg" />
      <fa-icon class="right-icon open-icon" [icon]="fa.faChevronUp"></fa-icon>
      <fa-icon
        class="right-icon closed-icon"
        [icon]="fa.faChevronDown"
      ></fa-icon>
    </div>
    <div class="ac-content">
      <ng-content select="[content]"></ng-content>
    </div>
  </div>`,
  styleUrls: ['./bcaf-accordion.component.scss'],
  imports: [FaIconComponent, CommonModule],
})
export class AccordionGroupComponent {
  fa = {
    faChevronUp,
    faChevronDown,
  };

  @Input() title: string = '';
  @Input() state: State = '';

  toggleContent = (e: any) => {
    const titletEl = e.target as HTMLElement;
    const isOpen = titletEl && titletEl.className.indexOf('display') >= 0;
    const accordionContainer = titletEl.closest('.bcaf-accordion-container');
    const onlyOpenOne = accordionContainer && accordionContainer.className.indexOf('single-open') > 0;

    if (onlyOpenOne && !isOpen && accordionContainer) {
      accordionContainer
        .querySelectorAll('.ac-title')
        .forEach((el) => el.classList.remove('display'));
    }
    titletEl.classList.toggle('display');

    if (!isOpen && titletEl) {
      titletEl.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }

  };
}
