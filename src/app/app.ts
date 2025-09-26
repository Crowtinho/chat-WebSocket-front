import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Chat } from "./components/chat/chat";

@Component({
  selector: 'app-root',
  imports: [Chat],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-chat');
}
