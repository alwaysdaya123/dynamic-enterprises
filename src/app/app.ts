import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Home } from './components/home/home';
import { AboutComponent } from './components/about/about';
import { BusinessesComponent } from './components/businesses/businesses';
import { DairyComponent } from './components/dairy/dairy';
import { RentalsComponent } from './components/rentals/rentals';
import { ImportExportComponent } from './components/import-export/import-export';
import { SuppliesComponent } from './components/supplies/supplies';
import { ServicesComponent } from './components/services/services';
import { GalleryComponent } from './components/gallery/gallery';
import { ContactComponent } from './components/contact/contact';
import { FooterComponent } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Home,AboutComponent,BusinessesComponent,DairyComponent, RentalsComponent,ImportExportComponent, SuppliesComponent, ServicesComponent,  GalleryComponent,
    ContactComponent,
    FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('dynamic-enterprises');
}
