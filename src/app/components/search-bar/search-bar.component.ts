import { Component, EventEmitter, input, Input, model, output, Output} from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-search-bar',
  imports: [FormsModule],
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.css']
})
export class SearchBarComponent {
     search = model<string>('initial');
     //searchChange = output<string>();

     searchButtonClicked = Output(); // Correction ici

   //searchButtonClicked = Output({alias: 'submit'});

    searchClick(){
      // console.log("click");
      this.searchButtonClicked.emit();
    }

    // updateSearch(value: string){
    //      this.search.set(value);
    // }
}
