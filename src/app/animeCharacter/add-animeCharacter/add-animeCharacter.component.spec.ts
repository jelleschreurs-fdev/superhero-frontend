import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddAnimeCharacterComponent } from './add-animeCharacter.component';

describe('AddAnimeCharacterComponent', () => {
  let component: AddAnimeCharacterComponent;
  let fixture: ComponentFixture<AddAnimeCharacterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddAnimeCharacterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddAnimeCharacterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
