// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-services',
//   imports: [],
//   templateUrl: './services.html',
//   styleUrl: './services.css',
// })
// export class Services {}
import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class ServicesComponent {
  services = [
    {
      icon: '🤝',
      title: 'Business Support',
      description: 'Support for customer and business requirements.',
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85'
    },
    {
      icon: '📋',
      title: 'Business Consulting',
      description: 'Discuss business requirements and potential opportunities.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=85'
    },
    {
      icon: '🚚',
      title: 'Supply Coordination',
      description: 'Coordination for product sourcing and supply requirements.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85'
    },
    {
      icon: '🌐',
      title: 'Business Networking',
      description: 'Explore connections and opportunities for business growth.',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85'
    }
  ];

  whatsappLink =
    'https://wa.me/919885474826?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20your%20business%20services.';
}