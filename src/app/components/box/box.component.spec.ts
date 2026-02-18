import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { BoxComponent } from './box.component';

// ── Host wrapper component for testing input bindings ──
@Component({
    selector: 'test-host',
    imports: [BoxComponent],
    template: `
    <ui-box
      [p]="p" [px]="px" [py]="py" [pt]="pt" [pr]="pr" [pb]="pb" [pl]="pl"
      [m]="m" [mx]="mx" [my]="my" [mt]="mt" [mr]="mr" [mb]="mb" [ml]="ml"
      [w]="w" [h]="h" [minW]="minW" [maxW]="maxW" [minH]="minH" [maxH]="maxH"
      [display]="display" [bg]="bg" [color]="color"
      [border]="border" [borderRadius]="borderRadius"
    >
      {{ content }}
    </ui-box>
  `,
})
class TestHostComponent {
    content = 'Hello Box';
    p: string | undefined;
    px: string | undefined;
    py: string | undefined;
    pt: string | undefined;
    pr: string | undefined;
    pb: string | undefined;
    pl: string | undefined;
    m: string | undefined;
    mx: string | undefined;
    my: string | undefined;
    mt: string | undefined;
    mr: string | undefined;
    mb: string | undefined;
    ml: string | undefined;
    w: string | undefined;
    h: string | undefined;
    minW: string | undefined;
    maxW: string | undefined;
    minH: string | undefined;
    maxH: string | undefined;
    display: string | undefined;
    bg: string | undefined;
    color: string | undefined;
    border: string | undefined;
    borderRadius: string | undefined;
}

describe('BoxComponent', () => {
    let fixture: ComponentFixture<TestHostComponent>;
    let host: TestHostComponent;
    let boxEl: HTMLElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TestHostComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(TestHostComponent);
        host = fixture.componentInstance;
        // fixture.detectChanges(); // Removed this line
        boxEl = fixture.nativeElement.querySelector('ui-box')!;
    });

    // ── Basic rendering ──

    it('should create the component', () => {
        expect(boxEl).toBeTruthy();
    });

    it('should project content via ng-content', () => {
        fixture.detectChanges();
        expect(boxEl.textContent?.trim()).toBe('Hello Box');
    });

    it('should render as block element by default', () => {
        expect(boxEl.style.display).not.toBe('none');
    });

    // ── Padding ──

    it('should apply p (all sides padding)', () => {
        host.p = '16px';
        fixture.detectChanges();

        expect(boxEl.style.paddingTop).toBe('16px');
        expect(boxEl.style.paddingRight).toBe('16px');
        expect(boxEl.style.paddingBottom).toBe('16px');
        expect(boxEl.style.paddingLeft).toBe('16px');
    });

    it('should apply px (horizontal padding)', () => {
        host.px = '24px';
        fixture.detectChanges();

        expect(boxEl.style.paddingLeft).toBe('24px');
        expect(boxEl.style.paddingRight).toBe('24px');
        expect(boxEl.style.paddingTop).toBe('');
        expect(boxEl.style.paddingBottom).toBe('');
    });

    it('should apply py (vertical padding)', () => {
        host.py = '12px';
        fixture.detectChanges();

        expect(boxEl.style.paddingTop).toBe('12px');
        expect(boxEl.style.paddingBottom).toBe('12px');
        expect(boxEl.style.paddingLeft).toBe('');
        expect(boxEl.style.paddingRight).toBe('');
    });

    it('should cascade: pt overrides py which overrides p', () => {
        host.p = '8px';
        host.py = '16px';
        host.pt = '32px';
        fixture.detectChanges();

        expect(boxEl.style.paddingTop).toBe('32px');    // pt wins
        expect(boxEl.style.paddingBottom).toBe('16px');  // py wins over p
        expect(boxEl.style.paddingLeft).toBe('8px');     // p fallback
        expect(boxEl.style.paddingRight).toBe('8px');    // p fallback
    });

    it('should apply individual padding sides (pt, pr, pb, pl)', () => {
        host.pt = '4px';
        host.pr = '8px';
        host.pb = '12px';
        host.pl = '16px';
        fixture.detectChanges();

        expect(boxEl.style.paddingTop).toBe('4px');
        expect(boxEl.style.paddingRight).toBe('8px');
        expect(boxEl.style.paddingBottom).toBe('12px');
        expect(boxEl.style.paddingLeft).toBe('16px');
    });

    // ── Margin ──

    it('should apply m (all sides margin)', () => {
        host.m = '10px';
        fixture.detectChanges();

        expect(boxEl.style.marginTop).toBe('10px');
        expect(boxEl.style.marginRight).toBe('10px');
        expect(boxEl.style.marginBottom).toBe('10px');
        expect(boxEl.style.marginLeft).toBe('10px');
    });

    it('should apply mx (horizontal margin)', () => {
        host.mx = '20px';
        fixture.detectChanges();

        expect(boxEl.style.marginLeft).toBe('20px');
        expect(boxEl.style.marginRight).toBe('20px');
    });

    it('should cascade: mt overrides my which overrides m', () => {
        host.m = '4px';
        host.my = '8px';
        host.mt = '16px';
        fixture.detectChanges();

        expect(boxEl.style.marginTop).toBe('16px');    // mt wins
        expect(boxEl.style.marginBottom).toBe('8px');  // my wins over m
        expect(boxEl.style.marginLeft).toBe('4px');    // m fallback
        expect(boxEl.style.marginRight).toBe('4px');   // m fallback
    });

    // ── Size ──

    it('should apply width and height', () => {
        host.w = '200px';
        host.h = '100px';
        fixture.detectChanges();

        expect(boxEl.style.width).toBe('200px');
        expect(boxEl.style.height).toBe('100px');
    });

    // Modified to be async + whenStable()
    it('should apply min/max width and height', async () => {
        host.minW = '50px';
        host.maxW = '500px';
        host.minH = '30px';
        host.maxH = '300px';
        fixture.detectChanges();
        await fixture.whenStable();

        expect(boxEl.style.minWidth).toBe('50px');
        expect(boxEl.style.maxWidth).toBe('500px');
        expect(boxEl.style.minHeight).toBe('30px');
        expect(boxEl.style.maxHeight).toBe('300px');
    });

    // ── Appearance ──

    // Modified to be async + whenStable()
    it('should apply background color', async () => {
        host.bg = 'red';
        fixture.detectChanges();
        await fixture.whenStable();

        expect(boxEl.style.backgroundColor).toBe('red');
    });

    // Modified to be async + whenStable()
    it('should apply text color', async () => {
        host.color = 'blue';
        fixture.detectChanges();
        await fixture.whenStable();

        expect(boxEl.style.color).toBe('blue');
    });

    // Modified to be async + whenStable()
    it('should apply border and border-radius', async () => {
        host.border = '1px solid black';
        host.borderRadius = '8px';
        fixture.detectChanges();
        await fixture.whenStable();

        expect(boxEl.style.border).toBe('1px solid black');
        expect(boxEl.style.borderRadius).toBe('8px');
    });

    it('should apply display property', () => {
        host.display = 'flex';
        fixture.detectChanges();

        expect(boxEl.style.display).toBe('flex');
    });

    // ── Combined properties ──

    it('should apply multiple properties together', () => {
        host.p = '16px';
        host.m = '8px';
        host.w = '300px';
        host.h = '150px';
        host.bg = '#f0f0f0';
        host.color = '#333';
        host.borderRadius = '4px';
        fixture.detectChanges();

        expect(boxEl.style.paddingTop).toBe('16px');
        expect(boxEl.style.marginTop).toBe('8px');
        expect(boxEl.style.width).toBe('300px');
        expect(boxEl.style.height).toBe('150px');
        expect(boxEl.style.backgroundColor).toBe('rgb(240, 240, 240)');
        expect(boxEl.style.color).toBe('rgb(51, 51, 51)');
        expect(boxEl.style.borderRadius).toBe('4px');
    });
});
