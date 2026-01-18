import { Component, signal } from '@angular/core';
import { Greeting } from '../greeting/greeting';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  title = signal('My First Angular App!');
}
