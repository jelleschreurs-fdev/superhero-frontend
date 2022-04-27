import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AnimeCharactersComponent } from './animeCharacters/animeCharacters.component';
import { AnimeCharactersDetailComponent } from './animeCharacters-detail/animeCharacters-detail.component';
import { AddAnimeCharacterComponent } from './add-animeCharacter/add-animeCharacter.component';
import { EditAnimeCharacterComponent } from './edit-animeCharacter/edit-animeCharacter.component';

const animeCharacterRoutes: Routes = [
  {
    path: 'add',
    component: AddAnimeCharacterComponent
  },
  {
    path: 'edit/:animeCharacterId',
    component: EditAnimeCharacterComponent
  },
  {
    path: '',
    component: AnimeCharactersComponent
  },
  {
    path: ':animeCharacterId',
    component: AnimeCharactersDetailComponent
  }
];

@NgModule({
  imports: [
    RouterModule.forChild(animeCharacterRoutes)
  ],
  exports: [
    RouterModule
  ]
})

export class AnimeCharacterRoutingModule {
}
