// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-import-export',
//   imports: [],
//   templateUrl: './import-export.html',
//   styleUrl: './import-export.css',
// })
// export class ImportExport {}
import { Component } from '@angular/core';

@Component({
  selector: 'app-import-export',
  standalone: true,
  imports: [],
  templateUrl: './import-export.html',
  styleUrl: './import-export.css'
})
export class ImportExportComponent {
  tradeServices = [
    {
      icon: '🚢',
      title: 'Global Trade',
      description: 'Explore opportunities for connecting products and markets internationally.',
      image: 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=900&q=85'
    },
    {
      icon: '📦',
      title: 'Product Sourcing',
      description: 'Showcase product sourcing and supply opportunities for business requirements.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85'
    },
    {
      icon: '🚛',
      title: 'Logistics & Distribution',
      description: 'Explore transportation, logistics and distribution-related solutions.',
      image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=900&q=85'
    }
  ];
}