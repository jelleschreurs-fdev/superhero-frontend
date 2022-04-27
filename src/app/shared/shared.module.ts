import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { AnimeCharacterService } from './services/animeCharacter.service';
import { MissionService } from './services/mission.service';

@NgModule({
  imports: [
    CommonModule,
    HttpClientModule
  ],
  declarations: [],
  providers: [
    AnimeCharacterService,
    MissionService
  ]
})
export class SharedModule { }
