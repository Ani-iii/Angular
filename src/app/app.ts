import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Leocomponent } from './Leo/Leo.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Leocomponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  title = signal('my-angular-app');
}