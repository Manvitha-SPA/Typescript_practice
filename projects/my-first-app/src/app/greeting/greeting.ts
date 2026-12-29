import { Component, ViewEncapsulation, Input, Output, EventEmitter } from '@angular/core';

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
  @Output() liked = new EventEmitter();
  onLike() {
    console.log('event trigged in the greeting component');
    this.liked.emit();
  }
}
