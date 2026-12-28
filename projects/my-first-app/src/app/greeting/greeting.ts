import { Component, ViewEncapsulation, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-greeting',
  styleUrl: './greeting.css',
  templateUrl: './greeting.html',
  // encapsulation: ViewEncapsulation.None,
})
export class Greeting {
  greet = 'Hello,Good morning';
  @Input() name = '';
}
