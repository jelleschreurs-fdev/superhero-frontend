import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AnimeCharactersDetailComponent } from './animeCharacters-detail.component';

describe('AnimeCharactersDetailComponent', () => {
  let component: AnimeCharactersDetailComponent;
  let fixture: ComponentFixture<AnimeCharactersDetailComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AnimeCharactersDetailComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AnimeCharactersDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
