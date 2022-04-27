import { Component, OnInit } from '@angular/core';
import { AnimeCharacterService } from 'src/app/shared/services/animeCharacter.service';
import { AnimeCharacter } from '../animeCharacter.interface';
import { Router } from '@angular/router';

@Component({
  selector: 'app-animeCharacters',
  templateUrl: './animeCharacters.component.html',
  styleUrls: ['./animeCharacters.component.css']
})
export class AnimeCharactersComponent implements OnInit {

  animeCharacters: AnimeCharacter[] = [];


  constructor(
    private animeCharacterService: AnimeCharacterService,
    private router: Router
  ) { }

  ngOnInit() {
    this.animeCharacterService.getAnimeCharacters().subscribe(animeCharacters => {
      this.animeCharacters = animeCharacters;
    });
  }

  addAnimeCharacter() {
    this.router.navigateByUrl('/animeCharacters/add');
  }

}
