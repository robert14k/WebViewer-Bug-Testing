import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WebViewerComponent } from './webviewer/webviewer.component';
import { DogViewComponent } from './dog-view/dog-view.component';

@Component({
  selector: 'app-root',
  styleUrls: ['app.component.css'],
  templateUrl: 'app.component.html',
  imports: [CommonModule, WebViewerComponent, DogViewComponent],
  standalone: true
})
export class AppComponent {
  title = 'webviewer-angular';
  activeView: 'viewer' | 'dog' = 'viewer';

  setActiveView(view: 'viewer' | 'dog'): void {
    this.activeView = view;
  }
}
