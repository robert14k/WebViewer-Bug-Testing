import { Component } from '@angular/core';

@Component({
  selector: 'app-dog-view',
  templateUrl: './dog-view.component.html',
  styleUrls: ['./dog-view.component.css'],
  standalone: true
})
export class DogViewComponent {
  dogImageUrl = 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=900&q=80';
}
