import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnimeCharacterRoutingModule } from './animeCharacter-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AnimeCharactersComponent } from './animeCharacters/animeCharacters.component';
import { AnimeCharactersDetailComponent } from './animeCharacters-detail/animeCharacters-detail.component';
import { AddAnimeCharacterComponent } from './add-animeCharacter/add-animeCharacter.component';
import { EditAnimeCharacterComponent } from './edit-animeCharacter/edit-animeCharacter.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    AnimeCharacterRoutingModule
  ],
  declarations: [AnimeCharactersComponent, AnimeCharactersDetailComponent, AddAnimeCharacterComponent, EditAnimeCharacterComponent]
})
export class AnimeCharacterModule { }
