// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-dairy',
//   imports: [],
//   templateUrl: './dairy.html',
//   styleUrl: './dairy.css',
// })
// export class Dairy {}
import { Component } from '@angular/core';

@Component({
  selector: 'app-dairy',
  standalone: true,
  imports: [],
  templateUrl: './dairy.html',
  styleUrl: './dairy.css'
})
export class DairyComponent {
  dairyServices = [
    {
      title: 'Dairy Farming',
      description: 'Showcasing dairy farm activities and cattle management.',
      image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=900&q=85',
      icon: '🐄'
    },
    {
      title: 'Fresh Milk',
      description: 'Milk supply and dairy-related offerings.',
      image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=900&q=85',
      icon: '🥛'
    },
    {
      title: 'Milk Products',
      description: 'Explore milk-based products and dairy solutions.',
      image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=900&q=85',
      icon: '🧀'
    }
  ];
}