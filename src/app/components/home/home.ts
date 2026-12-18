import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home  {

  businessHighlights = [
    'Dairy Farms',
    'Rental Properties',
    'Import & Export',
    'General Supplies'
  ];

}
