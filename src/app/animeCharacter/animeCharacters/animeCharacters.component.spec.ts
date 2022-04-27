import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AnimeCharactersComponent } from './animeCharacters.component';

describe('AnimeCharactersComponent', () => {
  let component: AnimeCharactersComponent;
  let fixture: ComponentFixture<AnimeCharactersComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AnimeCharactersComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AnimeCharactersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
