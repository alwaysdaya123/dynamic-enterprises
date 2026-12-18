// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-footer',
//   imports: [],
//   templateUrl: './footer.html',
//   styleUrl: './footer.css',
// })
// export class Footer {}
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class FooterComponent {

  currentYear = new Date().getFullYear();

  businessName = 'Dynamic Enterprises and Supplies';

  phone = '9885474826';

  whatsappLink =
    'https://wa.me/919885474826?text=' +
    encodeURIComponent('Hello Dynamic Enterprises and Supplies. I would like to know more about your business.');

  quickLinks = [
    { name: 'Home', link: '#home' },
    { name: 'About Us', link: '#about' },
    { name: 'Our Businesses', link: '#businesses' },
    { name: 'Gallery', link: '#gallery' },
    { name: 'Contact Us', link: '#contact' }
  ];

  businessLinks = [
    { name: 'Dairy Farms', link: '#dairy' },
    { name: 'Rental Properties', link: '#rentals' },
    { name: 'Import & Export', link: '#import-export' },
    { name: 'General Supplies', link: '#supplies' },
    { name: 'Business Services', link: '#services' }
  ];

}