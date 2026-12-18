
import { Component } from '@angular/core';

@Component({
  selector: 'app-businesses',
  standalone: true,
  imports: [],
  templateUrl: './businesses.html',
  styleUrl: './businesses.css'
})
export class BusinessesComponent {

  businessList = [

  {
    id: 1,
    title: 'Dairy Farms',
    category: 'AGRICULTURE & DAIRY',
    description: 'Explore dairy farming activities and milk-related products and services.',
    image: 'https://storage.googleapis.com/adoric-user-images/71c5d18f-8ac3-4254-b25d-b88e5726f3ba.png',
    icon: '🥛',
    link: '#dairy'
  }
,
    {
      id: 2,
      title: 'Rental Properties',
      category: 'REAL ESTATE',
      description: 'Discover residential rental properties and comfortable accommodation.',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=85',
      icon: '🏠',
      link: '#rentals'
    },
    {
      id: 3,
      title: 'Import & Export',
      category: 'INTERNATIONAL TRADE',
      description: 'Business activities connecting products and markets across borders.',
      image: 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=900&q=85',
      icon: '🌍',
      link: '#import-export'
    },
    {
      id: 4,
      title: 'General Supplies',
      category: 'SUPPLY & DISTRIBUTION',
      description: 'General supply solutions for different customer and business requirements.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85',
      icon: '📦',
      link: '#supplies'
    },
    {
      id: 5,
      title: 'Business Services',
      category: 'BUSINESS SOLUTIONS',
      description: 'A range of additional business services based on customer requirements.',
      image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=85',
      icon: '💼',
      link: '#services'
    },
    {
      id: 6,
      title: 'Other Ventures',
      category: 'DIVERSE OPPORTUNITIES',
      description: 'Discover other business activities and opportunities under our enterprise.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85',
      icon: '✦',
      link: '#contact'
    }
  ];

}
