import { AnimeCharacter } from '../animeCharacter/animeCharacter.interface';

export interface Mission {
  id?: number;
  missionName: string;
  completed: boolean;
  deleted: boolean;
}
