import { Component } from '@angular/core';
import { Greeting } from './greeting/greeting';

@Component({
  imports: [Greeting],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  namee = 'world';
  likedCount = 0;
  onLiked() {
    this.likedCount += 1;
  }
}
