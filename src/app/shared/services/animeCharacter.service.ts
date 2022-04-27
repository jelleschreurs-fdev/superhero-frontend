import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AnimeCharacter } from 'src/app/animeCharacter/animeCharacter.interface';
import { MissionAnimeCharacter } from "../../animeCharacter/missionAnimeCharacter.interface";

const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type':  'application/json'
  })
};

const secureHttpOptions = {headers: new HttpHeaders({Authorization: 'Basic ' + btoa('admin:admin')})};

@Injectable({
  providedIn: 'root'
})
export class AnimeCharacterService {

  animeCharacterApiUrl = 'http://localhost:8081/api/animeCharacters';

  constructor(private http: HttpClient) { }

  getAnimeCharacters(): Observable<AnimeCharacter[]> {
    return <Observable<AnimeCharacter[]>> this.http.get(this.animeCharacterApiUrl);
  }

  getAnimeCharacterById(animeCharacterId: number): Observable<AnimeCharacter> {
    return <Observable<AnimeCharacter>> this.http.get(this.animeCharacterApiUrl + '/' + animeCharacterId);
  }

  addAnimeCharacter(animeCharacter: AnimeCharacter) {
    return this.http.post(this.animeCharacterApiUrl, animeCharacter, httpOptions);
  }

  updateAnimeCharacter(animeCharacterId: number, animeCharacter: AnimeCharacter) {
    return this.http.put(this.animeCharacterApiUrl + '/' + animeCharacterId, animeCharacter, httpOptions);
  }

  addMissionToAnimeCharacter(missionAnimeCharacter: MissionAnimeCharacter) {
    return this.http.post(this.animeCharacterApiUrl + '/add-animeCharacter-to-mission', missionAnimeCharacter, httpOptions);
  }

  deleteAnimeCharacter(animeCharacterId: number) {
    return this.http.delete(this.animeCharacterApiUrl+ '/' + animeCharacterId, secureHttpOptions);
  }

}
