import { Component } from '@angular/core';
import { RouterOutlet, RouterModule} from '@angular/router';
import { SearchBarComponent } from './search-bar/search-bar'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule, SearchBarComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'APPDEV1_MG_SEARCH';
}
