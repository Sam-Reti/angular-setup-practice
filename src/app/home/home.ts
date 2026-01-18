import { Component, signal } from '@angular/core';
import { Greeting } from '../components/greeting/greeting';
import { Counter } from '../components/counter/counter';

@Component({
  selector: 'app-home',
  imports: [Greeting, Counter],
  standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  homemessage = signal('hello World');

  keyUpHandler(event: KeyboardEvent) {
    console.log(`user pressed ${event.key} key`);
  }
}
