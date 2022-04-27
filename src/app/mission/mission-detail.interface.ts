import {AnimeCharacter} from '../animeCharacter/animeCharacter.interface';
import {Mission} from './mission.interface';

export interface MissionDetail extends Mission{
  animeCharacters?: AnimeCharacter[];
}
