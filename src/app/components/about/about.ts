
import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class AboutComponent {

  businessValues = [
    {
      icon: '✦',
      title: 'Quality',
      description: 'We focus on quality in every business activity.'
    },
    {
      icon: '◇',
      title: 'Trust',
      description: 'Building strong and reliable customer relationships.'
    },
    {
      icon: '✓',
      title: 'Commitment',
      description: 'Dedicated to understanding customer requirements.'
    }
  ];

}
