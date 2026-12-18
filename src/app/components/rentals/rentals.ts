// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-rentals',
//   imports: [],
//   templateUrl: './rentals.html',
//   styleUrl: './rentals.css',
// })
// export class Rentals {}
import { Component } from '@angular/core';

@Component({
  selector: 'app-rentals',
  standalone: true,
  imports: [],
  templateUrl: './rentals.html',
  styleUrl: './rentals.css'
})
export class RentalsComponent {
  rental = {
    title: '1 BHK Semi-Furnished Rental Home',
    location: 'Beside Vijaya Hospital, Opposite AGL Gas Station',
    rent: '₹15,000',
    advance: '₹30,000',
    description: 'A comfortable 1 BHK home in a newly constructed residential building with CCTV surveillance.',
    features: [
      '1 BHK residential accommodation',
      'Semi-furnished property',
      'CCTV surveillance',
      'Newly constructed building',
      'Convenient location'
    ],
    nearbyPlaces: [
      { name: 'TATA Electronics', distance: '1 km' },
      { name: 'Honda', distance: 'Approximately 2 km' }
    ],
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85'
    ]
  };

  get whatsappLink(): string {
    return 'https://wa.me/919885474826?text=' +
      encodeURIComponent('Hello, I am interested in your 1 BHK rental property. Please share more details.');
  }
}