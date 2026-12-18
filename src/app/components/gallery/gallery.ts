// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-gallery',
//   imports: [],
//   templateUrl: './gallery.html',
//   styleUrl: './gallery.css',
// })
// export class Gallery {}
import { Component } from '@angular/core';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css'
})
export class GalleryComponent {

  galleryImages = [
    {
      title: 'Dairy Farming',
      category: 'AGRICULTURE',
      image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=1000&q=85'
    },
    {
      title: 'Fresh Milk',
      category: 'DAIRY',
      image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=1000&q=85'
    },
    {
      title: 'Rental Properties',
      category: 'REAL ESTATE',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85'
    },
    {
      title: 'Global Trade',
      category: 'IMPORT & EXPORT',
      image: 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1000&q=85'
    },
    {
      title: 'Warehouse',
      category: 'GENERAL SUPPLIES',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85'
    },
    {
      title: 'Business Meetings',
      category: 'BUSINESS SERVICES',
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85'
    },
    {
      title: 'Product Distribution',
      category: 'SUPPLY CHAIN',
      image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=1000&q=85'
    },
    {
      title: 'Corporate Workspace',
      category: 'ENTERPRISE',
      image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85'
    }
  ];

}