import { Component, computed, input } from '@angular/core';

@Component({
    selector: 'ui-box',
    template: `<ng-content />`,
    styleUrl: './box.component.css',
    host: {
        '[style.padding-top]': 'paddingTop()',
        '[style.padding-right]': 'paddingRight()',
        '[style.padding-bottom]': 'paddingBottom()',
        '[style.padding-left]': 'paddingLeft()',
        '[style.margin-top]': 'marginTop()',
        '[style.margin-right]': 'marginRight()',
        '[style.margin-bottom]': 'marginBottom()',
        '[style.margin-left]': 'marginLeft()',
        '[style.width]': 'w()',
        '[style.height]': 'h()',
        '[style.min-width]': 'minW()',
        '[style.max-width]': 'maxW()',
        '[style.min-height]': 'minH()',
        '[style.max-height]': 'maxH()',
        '[style.display]': 'display()',
        '[style.background-color]': 'bg()',
        '[style.color]': 'color()',
        '[style.border]': 'border()',
        '[style.border-radius]': 'borderRadius()',
    },
})
export class BoxComponent {
    // ── Padding inputs ──
    /** Padding (all sides) */
    readonly p = input<string | undefined>(undefined);
    /** Padding horizontal (left & right) */
    readonly px = input<string | undefined>(undefined);
    /** Padding vertical (top & bottom) */
    readonly py = input<string | undefined>(undefined);
    /** Padding top */
    readonly pt = input<string | undefined>(undefined);
    /** Padding right */
    readonly pr = input<string | undefined>(undefined);
    /** Padding bottom */
    readonly pb = input<string | undefined>(undefined);
    /** Padding left */
    readonly pl = input<string | undefined>(undefined);

    // ── Margin inputs ──
    /** Margin (all sides) */
    readonly m = input<string | undefined>(undefined);
    /** Margin horizontal (left & right) */
    readonly mx = input<string | undefined>(undefined);
    /** Margin vertical (top & bottom) */
    readonly my = input<string | undefined>(undefined);
    /** Margin top */
    readonly mt = input<string | undefined>(undefined);
    /** Margin right */
    readonly mr = input<string | undefined>(undefined);
    /** Margin bottom */
    readonly mb = input<string | undefined>(undefined);
    /** Margin left */
    readonly ml = input<string | undefined>(undefined);

    // ── Size inputs ──
    /** Width */
    readonly w = input<string | undefined>(undefined);
    /** Height */
    readonly h = input<string | undefined>(undefined);
    /** Min width */
    readonly minW = input<string | undefined>(undefined);
    /** Max width */
    readonly maxW = input<string | undefined>(undefined);
    /** Min height */
    readonly minH = input<string | undefined>(undefined);
    /** Max height */
    readonly maxH = input<string | undefined>(undefined);

    // ── Appearance inputs ──
    /** Display */
    readonly display = input<string | undefined>(undefined);
    /** Background color */
    readonly bg = input<string | undefined>(undefined);
    /** Text color */
    readonly color = input<string | undefined>(undefined);
    /** Border */
    readonly border = input<string | undefined>(undefined);
    /** Border radius */
    readonly borderRadius = input<string | undefined>(undefined);

    // ── Computed: Cascading padding (pt > py > p) ──
    protected readonly paddingTop = computed(() => this.pt() ?? this.py() ?? this.p());
    protected readonly paddingRight = computed(() => this.pr() ?? this.px() ?? this.p());
    protected readonly paddingBottom = computed(() => this.pb() ?? this.py() ?? this.p());
    protected readonly paddingLeft = computed(() => this.pl() ?? this.px() ?? this.p());

    // ── Computed: Cascading margin (mt > my > m) ──
    protected readonly marginTop = computed(() => this.mt() ?? this.my() ?? this.m());
    protected readonly marginRight = computed(() => this.mr() ?? this.mx() ?? this.m());
    protected readonly marginBottom = computed(() => this.mb() ?? this.my() ?? this.m());
    protected readonly marginLeft = computed(() => this.ml() ?? this.mx() ?? this.m());
}
