import { Mission } from "../mission/mission.interface";

export interface AnimeCharacter {
  id?: number;
  firstName: string;
  lastName: string;
  animeCharacterName: string;
  missions?: Mission[];
}
