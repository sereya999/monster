import { Component, computed, input, Input, InputSignal, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { Monster } from '../../models/monster.model';
import { MonsterTypeProperties } from '../../utils/monster.utils';

@Component({
  selector: 'app-playings-cards',
  imports: [],
  templateUrl: './playings-cards.component.html',
  styleUrl: './playings-cards.component.css'
})
export class PlayingsCardsComponent{
  
  // @Input({
  //   alias:'my-monster',
  //   transform: (value: Monster) => {
  //     value.hp = value.hp / 2;
  //     return value;
  //   }
  // }) monster: Monster = new Monster();

   monster = input(new Monster());
   //monsterTypeIcon:  string = "img/chat.jpg";
   monsterTypeIcon = computed(() => {
      return MonsterTypeProperties[this.monster().type].imageUrl;
   });
   backgroundColor = computed(() => {
    return MonsterTypeProperties[this.monster().type].color;
 });

}
  
