import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SortingTable } from "./component/sorting-table/sorting-table";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule, SortingTable],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('basicSortingTable');
}
