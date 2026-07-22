import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Home } from './home';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should show the welcome message after the button is clicked', () => {
    const button = fixture.nativeElement.querySelector('button');
    expect(button).toBeTruthy();
    expect(fixture.nativeElement.textContent).not.toContain('The message appeared after your click event.');

    button.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('The message appeared after your click event.');
  });
});
