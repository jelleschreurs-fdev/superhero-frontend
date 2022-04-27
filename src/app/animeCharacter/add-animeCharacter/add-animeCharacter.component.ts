import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, } from '@angular/forms';
import { Router } from '@angular/router';
import { AnimeCharacterService } from 'src/app/shared/services/animeCharacter.service';
import { AnimeCharacter } from '../animeCharacter.interface';

@Component({
  selector: 'app-add-animeCharacter',
  templateUrl: './add-animeCharacter.component.html',
  styleUrls: ['./add-animeCharacter.component.css']
})
export class AddAnimeCharacterComponent implements OnInit {

  animeCharacterForm!: FormGroup;

  constructor(
    private router: Router,
    private animeCharacterService: AnimeCharacterService
  ) { }

  ngOnInit() {
    this.createForm();
  }

  private createForm() {
    this.animeCharacterForm = new FormGroup({
      firstName: new FormControl('', Validators.required),
      lastName: new FormControl('', Validators.required),
      animeCharacterName: new FormControl('', Validators.required)
    });
  }

  addAnimeCharacter() {
    const newAnimeCharacter :AnimeCharacter = {
      firstName: this.animeCharacterForm.value.firstName,
      lastName: this.animeCharacterForm.value.lastName,
      animeCharacterName: this.animeCharacterForm.value.animeCharacterName
    };

    this.animeCharacterService.addAnimeCharacter(newAnimeCharacter).subscribe(() => {
      this.router.navigateByUrl('/animeCharacters');
    });
  }

}
