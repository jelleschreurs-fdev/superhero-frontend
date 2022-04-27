import { Component, OnInit } from '@angular/core';
import { switchMap } from 'rxjs/operators';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import { FormControl, FormGroup } from '@angular/forms';
import { AnimeCharacterService } from 'src/app/shared/services/animeCharacter.service';
import { AnimeCharacter } from '../animeCharacter.interface';
import { MissionService } from 'src/app/shared/services/mission.service';
import { Mission } from 'src/app/mission/mission.interface';

@Component({
  selector: 'app-animeCharacters-detail',
  templateUrl: './animeCharacter-detail.component.html',
  styleUrls: ['./animeCharacter-detail.component.css']
})
export class AnimeCharactersDetailComponent implements OnInit {
  animeCharacterId?: number;
  animeCharacter?: AnimeCharacter;
  isMission = false;
  missions?: Mission[];
  selectedOption?: string;

  missionCtrl = new FormControl();

  myForm!: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private animeCharacterService: AnimeCharacterService,
    private missionService: MissionService
  ) { }

  ngOnInit() {
    this.createForm();

    // Get response based on parameter in url
    this.route.paramMap.pipe(
      switchMap((params: ParamMap) => {
        this.animeCharacterId = parseInt(params.get('animeCharacterId') as string);
        return this.animeCharacterService.getAnimeCharacterById(this.animeCharacterId);
      })
    ).subscribe(animeCharacter => {
      this.animeCharacter = animeCharacter;
      console.log(this.animeCharacter);
    });

    // Get all missions
    this.missionService.getMissions().subscribe(missions => {
      this.missions = missions;
    });
  }

  createForm() {
    this.myForm = new FormGroup({
      mission: this.missionCtrl
    });
  }

  addMissionToAnimeCharacter() {

    if (!this.selectedOption) {
      return;
    }
    const missionAnimeCharacter = {
      missionId: this.missions?.find(m => m.missionName === this.selectedOption)?.id,
      animeCharacterId: this.animeCharacterId
    };


    this.animeCharacterService.addMissionToAnimeCharacter(missionAnimeCharacter).subscribe(() => {
      this.animeCharacter = undefined;
      this.animeCharacterId = undefined;
      this.isMission = false;
      this.missions = undefined;
      this.selectedOption = undefined;
      this.ngOnInit();
    });
  }

  public saveCode(e: Event): void {
    //let find = this.missions?.find(x => x?.missionName === e?.value);
    console.log(e.target);
  }

  deleteAnimeCharacter() {
    if (this.animeCharacterId) {
      this.animeCharacterService.deleteAnimeCharacter(this.animeCharacterId).subscribe(() => {
        this.router.navigateByUrl('/animeCharacters');
      });
    }
  }

  editAnimeCharacter() {
    this.router.navigateByUrl('/heroes/edit/'+this.animeCharacterId);
  }

}
