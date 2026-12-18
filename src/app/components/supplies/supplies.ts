// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-supplies',
//   imports: [],
//   templateUrl: './supplies.html',
//   styleUrl: './supplies.css',
// })
// export class Supplies {}
import { Component } from '@angular/core';

@Component({
  selector: 'app-supplies',
  standalone: true,
  imports: [],
  templateUrl: './supplies.html',
  styleUrl: './supplies.css'
})
export class SuppliesComponent {
  supplyCategories = [
    {
      icon: '📦',
      title: 'General Products',
      description: 'General products and materials for different customer requirements.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85'
    },
    {
      icon: '🏭',
      title: 'Industrial Supplies',
      description: 'Showcasing industrial materials and business supply solutions.',
      image: 'https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=900&q=85'
    },
    {
      icon: '🚚',
      title: 'Distribution Support',
      description: 'Supply and distribution support for business requirements.',
      image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=900&q=85'
    },
    {
      icon: '🛒',
      title: 'Bulk Supply',
      description: 'Enquire about bulk product requirements and supply arrangements.',
      image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=900&q=85'
    }
  ];

  whatsappLink =
    'https://wa.me/919885474826?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20general%20supplies.';
}