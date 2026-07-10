import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PreloaderComponent } from './components/preloader/preloader.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PreloaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
