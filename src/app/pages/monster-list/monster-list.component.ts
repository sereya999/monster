import { PlayingsCardsComponent } from './../../components/playings-cards/playings-cards.component';
import { CommonModule } from '@angular/common';
import { Component, computed, inject, model, signal } from '@angular/core';
import { SearchBarComponent } from '../../components/search-bar/search-bar.component';
import { MonsterService } from '../../services/monster/monster.service';
import { Monster } from '../../models/monster.model';

@Component({
  selector: 'app-monster-list',
  standalone:true,
  imports: [CommonModule, PlayingsCardsComponent, SearchBarComponent],
  templateUrl: './monster-list.component.html',
  styleUrl: './monster-list.component.css'
})
export class MonsterListComponent {
  monsterService = inject(MonsterService);

  monsters = signal<Monster[]>([]);
  search = model('');

  filteredMonsters = computed(() => {
    return this.monsters().filter(monster => monster.name.includes(this.search()));
  })
  constructor(
    //private monsterService: MonsterService
    ){
    this.monsters.set(this.monsterService.getAll());
  }
   addMonster(){
     const genericMonster = new Monster();
     this.monsterService.add(genericMonster);
     this.monsters.set(this.monsterService.getAll());
   }

}
