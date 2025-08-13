import { MonsterService } from './services/monster/monster.service';
import { Component, computed, effect, inject, model, signal } from '@angular/core';
import { PlayingsCardsComponent } from "./components/playings-cards/playings-cards.component";
import { Monster } from './models/monster.model';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { MonsterType } from './utils/monster.utils';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [CommonModule,RouterOutlet]
})
export class AppComponent {


}
