// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-contact',
//   imports: [],
//   templateUrl: './contact.html',
//   styleUrl: './contact.css',
// })
// export class Contact {}
import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class ContactComponent {

  businessName = 'Dynamic Enterprises and Supplies';
  contactPerson = 'Alla. Dhana Krishna';
  phone = '9885474826';

  whatsappLink =
    'https://wa.me/919885474826?text=' +
    encodeURIComponent('Hello Dynamic Enterprises and Supplies, I would like to know more about your services.');

  emailLink = 'mailto:';

  services = [
    'Dairy Farms',
    'Rental Properties',
    'Import & Export',
    'General Supplies',
    'Business Services',
    'Other Enquiries'
  ];

  submitEnquiry(): void {
    alert('Thank you for your interest! Please contact us through WhatsApp to complete your enquiry.');
  }
}