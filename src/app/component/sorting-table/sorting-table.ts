import { Component, inject } from '@angular/core';
import { Shared } from '../../service/shared';

@Component({
  selector: 'app-sorting-table',
  imports: [],
  templateUrl: './sorting-table.html',
  styleUrl: './sorting-table.css',
})
export class SortingTable {
  sharedservice = inject(Shared);
  myCommentDetails: any[] = [];

  // I can create in sorting study how to create in logic in pagination pages in our inside table.

  pageData: any[] = [];

  sortColumn: string = '';
  sortAsc: boolean = true;


  ngOnInit(): void {
    this.sharedservice.getCommentList().subscribe((_param: any) => {
      console.log(_param)
      this.myCommentDetails = _param;

    });
  }

  sort(column: string) {

    if (this.sortColumn === column) {
      this.sortAsc = !this.sortAsc;   // toggle
    } else {
      this.sortColumn = column;
      this.sortAsc = true;
    }

    this.myCommentDetails.sort((a, b) => {
      if (a[column] < b[column]) return this.sortAsc ? -1 : 1;
      if (a[column] > b[column]) return this.sortAsc ? 1 : -1;
      return 0;
    });
  }
}
