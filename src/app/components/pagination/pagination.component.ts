import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.scss'
})
export class PaginationComponent implements OnInit, OnChanges {
  fa = {
    faChevronRight,
    faChevronLeft,
  };

  @Output() pageSize: EventEmitter<number> = new EventEmitter();
  @Output() activePage: EventEmitter<number> = new EventEmitter();
  @Input() totalRecord: number = 0;
  @Input() totalItems!: number;
  @Input() itemsPerPage!: number;
  @Input() totalPages!: number;

  @Output() pageChange = new EventEmitter<number>();

  pages: (number | string)[] = [];
  pageSizes = [10, 20, 50];
  selectedPageSize = 10;
  @Input() currentPage = 1;


  ngOnInit(): void {
    if (!this.totalPages && this.itemsPerPage) {
      this.totalPages = this.itemsPerPage;
    }
    this.setPages();
  }


  setTotalPage() {
    this.totalPages = this.itemsPerPage;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['totalPages'] || changes['currentPage']) {
      this.setPages();
    }
  }

  changePageSize(size: number) {
    this.selectedPageSize = size;
    this.pageSize.emit(size);
  }

  prev() {
    if (this.currentPage > 1) {
      this.activePage.emit(this.currentPage - 2);
    }
  }

  next() {
    if (this.currentPage < this.totalPages) {
      this.activePage.emit(this.currentPage);
    }
  }

  onPageChange(page: number | string) {
    if (typeof page === 'number') {
      this.activePage.emit(page - 1);
    }
  }

  public setPages(): void {
    this.pages = [];
    const maxPages = 4;

    if (this.totalPages <= maxPages + 2) {
      this.showAllPages();
    } else {
      const startPages = this.getStartPages();
      const endPages = this.getEndPages();
      const middlePages = this.getMiddlePages(maxPages);

      this.pages = [...startPages, ...middlePages, ...endPages];
    }
  }

  private showAllPages(): void {
    for (let i = 0; i <= this.totalPages - 1; i++) {
      this.pages.push(i + 1);
    }
  }

  private getStartPages(): number[] {
    return [1];
  }

  private getEndPages(): number[] {
    return [this.totalPages];
  }

  private getMiddlePages(maxPages: number): (number | string)[] {
    let middlePages: (number | string)[] = [];

    if (this.currentPage <= maxPages) {
      for (let i = 2; i <= maxPages + 1; i++) {
        middlePages.push(i);
      }
      middlePages.push('...');
    } else if (this.currentPage > this.totalPages - maxPages) {
      middlePages.push('...');
      for (let i = this.totalPages - maxPages; i < this.totalPages; i++) {
        middlePages.push(i);
      }
    } else {
      middlePages.push('...');
      for (let i = this.currentPage - 1; i <= this.currentPage + 1; i++) {
        middlePages.push(i);
      }
      middlePages.push('...');
    }

    return middlePages;
  }

}
