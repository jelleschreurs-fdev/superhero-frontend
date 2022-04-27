import { AnimeCharacterModule } from './animeCharacter.module';

describe('AnimeCharacterModule', () => {
  let animeCharacterModule: AnimeCharacterModule;

  beforeEach(() => {
    animeCharacterModule = new AnimeCharacterModule();
  });

  it('should create an instance', () => {
    expect(animeCharacterModule).toBeTruthy();
  });
});
