import { Component, OnInit } from '@angular/core';
import { switchMap } from 'rxjs/operators';
import { FormGroup, FormControl, Validators, } from '@angular/forms';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import { AnimeCharacterService } from 'src/app/shared/services/animeCharacter.service';
import { AnimeCharacter } from '../animeCharacter.interface';

@Component({
  selector: 'app-edit-animeCharacter',
  templateUrl: './edit-animeCharacter.component.html',
  styleUrls: ['./edit-animeCharacter.component.css']
})
export class EditAnimeCharacterComponent implements OnInit {

  animeCharacter?: AnimeCharacter;
  animeCharacterId?: number;
  animeCharacterForm!: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private animeCharacterService: AnimeCharacterService
  ) { }

  ngOnInit() {
    this.createForm();

    // Get response based on parameter in url
    this.route.paramMap.pipe(
      switchMap((params: ParamMap) => {
        this.animeCharacterId = parseInt(params.get('animeCharacterId') as string);
        return this.animeCharacterService.getAnimeCharacterById(this.animeCharacterId);
      })
    ).subscribe( animeCharacter => {
      this.animeCharacter = animeCharacter;
      this.animeCharacterForm.patchValue(animeCharacter);
      console.log(this.animeCharacter);
    });
  }

  private createForm() {
    this.animeCharacterForm = new FormGroup({
      firstName: new FormControl('', Validators.required),
      lastName: new FormControl('', Validators.required),
      animeCharacterName: new FormControl('', Validators.required),
      // missions: new FormControl('')
    });
  }

  updateAnimeCharacter() {
    const newAnimeCharacter = {
      firstName: this.animeCharacterForm.value.firstName,
      lastName: this.animeCharacterForm.value.lastName,
      animeCharacterName: this.animeCharacterForm.value.animeCharacterName,
      // missions: this.animeCharacter.missions
    };

    if (this.animeCharacterId) {
      this.animeCharacterService.updateAnimeCharacter(this.animeCharacterId, newAnimeCharacter).subscribe(() => {
        this.router.navigateByUrl('/animeCharacters/' + this.animeCharacterId);
      });
    }
  }

}
