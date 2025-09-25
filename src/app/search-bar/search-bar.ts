import { Component} from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router'
import { CommonModule } from '@angular/common'


@Component({
  selector: 'app-search-bar',
  imports: [ RouterOutlet, RouterModule, CommonModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css'
})
export class SearchBarComponent {
  data: any[] = [ 
    { id: 1, name: 'Facebook', details: "Your place to socialize on the internet" },
    { id: 2, name: 'Youtube', details: "Want to watch something while eating?" },
    { id: 3, name: 'Comicbook.com', details: "Daily news about comicbook/pop culture" },
    { id: 4, name: 'Instagram', details: "People sharing pictures of themselves on the internet for people to look at"},
    { id: 5, name: 'Shopee', details: "Amazon but it's cheaper" },
    { id: 6, name: 'Stardew Valley wiki', details: "A guide to one of the greatest RPG farming simulator ever made" },
    { id: 7, name: 'Warhammer', details: "Brother! The Codex Astartes awaits your gaze. For the Emperor!" },
    { id: 8, name: 'Codedex', details: "Practice your coding skills"}
  ];
  filteredResults: any[] = [];

  ngOnInit(): void {
    this.filteredResults = this.data; 
  }

  onSearch(event: any): void {
    const searchTerm = event.target.value.toLowerCase();
    this.filteredResults = this.data.filter(item =>
      item.name.toLowerCase().includes(searchTerm)
    );
  }
}
