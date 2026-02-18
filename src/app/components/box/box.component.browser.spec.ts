import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { BoxComponent } from './box.component';
import '../../../test-setup-browser';

// ── Host wrapper for browser tests ──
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
      <span class="box-content">{{ content }}</span>
    </ui-box>
  `,
})
class TestHostComponent {
    content = 'Browser Test';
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

describe('BoxComponent (Browser)', () => {
    let fixture: ComponentFixture<TestHostComponent>;
    let host: TestHostComponent;
    let boxEl: HTMLElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TestHostComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(TestHostComponent);
        host = fixture.componentInstance;
        boxEl = fixture.nativeElement.querySelector('ui-box')!;
    });

    // ── Real browser computed style tests ──

    it('should render as block element with correct computed display', () => {
        fixture.detectChanges();
        const computed = window.getComputedStyle(boxEl);
        expect(computed.display).toBe('block');
    });

    it('should apply padding with correct computed values', () => {
        host.p = '20px';
        fixture.detectChanges();

        const computed = window.getComputedStyle(boxEl);
        expect(computed.paddingTop).toBe('20px');
        expect(computed.paddingRight).toBe('20px');
        expect(computed.paddingBottom).toBe('20px');
        expect(computed.paddingLeft).toBe('20px');
    });

    it('should cascade padding correctly in computed styles', () => {
        host.p = '10px';
        host.px = '20px';
        host.pt = '30px';
        fixture.detectChanges();

        const computed = window.getComputedStyle(boxEl);
        expect(computed.paddingTop).toBe('30px');    // pt wins
        expect(computed.paddingRight).toBe('20px');   // px wins over p
        expect(computed.paddingBottom).toBe('10px');  // p fallback
        expect(computed.paddingLeft).toBe('20px');    // px wins over p
    });

    it('should apply margin with correct computed values', () => {
        host.m = '15px';
        fixture.detectChanges();

        const computed = window.getComputedStyle(boxEl);
        expect(computed.marginTop).toBe('15px');
        expect(computed.marginRight).toBe('15px');
        expect(computed.marginBottom).toBe('15px');
        expect(computed.marginLeft).toBe('15px');
    });

    // ── Layout / bounding rect tests ──

    it('should render with specified width and height', () => {
        host.w = '250px';
        host.h = '120px';
        fixture.detectChanges();

        const rect = boxEl.getBoundingClientRect();
        expect(rect.width).toBe(250);
        expect(rect.height).toBe(120);
    });

    it('should include padding in client dimensions (border-box)', () => {
        host.w = '200px';
        host.h = '100px';
        host.p = '10px';
        fixture.detectChanges();

        const rect = boxEl.getBoundingClientRect();
        // border-box: padding is included in declared width/height
        expect(rect.width).toBe(200);
        expect(rect.height).toBe(100);
    });

    it('should respect min-width constraint', () => {
        host.w = '50px';
        host.minW = '100px';
        fixture.detectChanges();

        const rect = boxEl.getBoundingClientRect();
        expect(rect.width).toBeGreaterThanOrEqual(100);
    });

    it('should respect max-width constraint', () => {
        host.w = '500px';
        host.maxW = '200px';
        fixture.detectChanges();

        const rect = boxEl.getBoundingClientRect();
        expect(rect.width).toBeLessThanOrEqual(200);
    });

    // ── Background color computed style ──

    it('should apply background color correctly', () => {
        host.bg = 'rgb(255, 0, 0)';
        fixture.detectChanges();

        const computed = window.getComputedStyle(boxEl);
        expect(computed.backgroundColor).toBe('rgb(255, 0, 0)');
    });

    it('should apply text color correctly', () => {
        host.color = 'rgb(0, 128, 0)';
        fixture.detectChanges();

        const computed = window.getComputedStyle(boxEl);
        expect(computed.color).toBe('rgb(0, 128, 0)');
    });

    it('should apply border-radius correctly', () => {
        host.borderRadius = '12px';
        fixture.detectChanges();

        const computed = window.getComputedStyle(boxEl);
        expect(computed.borderRadius).toBe('12px');
    });

    // ── Content projection ──

    it('should project child elements in real DOM', () => {
        fixture.detectChanges();
        const content = boxEl.querySelector('.box-content');
        expect(content).toBeTruthy();
        expect(content!.textContent?.trim()).toBe('Browser Test');
    });

    // ── Nested boxes ──

    it('should support nested Box components', async () => {
        // Re-create with nested template
        @Component({
            selector: 'test-nested',
            imports: [BoxComponent],
            template: `
        <ui-box [p]="'16px'" [bg]="'rgb(200, 200, 200)'" class="outer">
          <ui-box [p]="'8px'" [bg]="'rgb(100, 100, 100)'" class="inner">
            Nested content
          </ui-box>
        </ui-box>
      `,
        })
        class NestedComponent { }

        const nestedFixture = TestBed.createComponent(NestedComponent);
        nestedFixture.detectChanges();

        const outer = nestedFixture.nativeElement.querySelector('.outer')!;
        const inner = nestedFixture.nativeElement.querySelector('.inner')!;

        const outerStyle = window.getComputedStyle(outer);
        const innerStyle = window.getComputedStyle(inner);

        expect(outerStyle.paddingTop).toBe('16px');
        expect(outerStyle.backgroundColor).toBe('rgb(200, 200, 200)');
        expect(innerStyle.paddingTop).toBe('8px');
        expect(innerStyle.backgroundColor).toBe('rgb(100, 100, 100)');
        expect(inner.textContent?.trim()).toBe('Nested content');
    });

    // ── Display property ──

    it('should switch to flex display', () => {
        host.display = 'flex';
        fixture.detectChanges();

        const computed = window.getComputedStyle(boxEl);
        expect(computed.display).toBe('flex');
    });
});
