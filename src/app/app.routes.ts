import { Routes } from '@angular/router';

import { SearchBarComponent } from './search-bar/search-bar'
import { SearchResults} from './search-results/search-results'

export const routes: Routes = [
    {path: "search-bar", component: SearchBarComponent },
    {path: "search-results", component: SearchResults}
];