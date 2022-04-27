import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EditAnimeCharacterComponent } from './edit-animeCharacter.component';

describe('EditHeroComponent', () => {
  let component: EditAnimeCharacterComponent;
  let fixture: ComponentFixture<EditAnimeCharacterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EditAnimeCharacterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EditAnimeCharacterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
