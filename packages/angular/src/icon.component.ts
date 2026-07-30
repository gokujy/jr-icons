import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  Input,
  signal,
} from '@angular/core';
import {
  DEFAULT_ICON_SIZE,
  DEFAULT_ICON_STROKE_WIDTH,
  type IconDefinition,
  type SvgLength,
} from '@jr-icons/core';

import { JrIconRegistry } from './icon-registry.js';

/**
 * Renders a JR icon from a direct definition (recommended) or an optional dynamic registry.
 */
@Component({
  selector: 'jr-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (resolvedIcon(); as definition) {
      <svg
        xmlns="http://www.w3.org/2000/svg"
        [attr.viewBox]="definition.viewBox"
        [attr.width]="resolvedWidth()"
        [attr.height]="resolvedHeight()"
        fill="none"
        stroke="currentColor"
        stroke-linecap="round"
        stroke-linejoin="round"
        [attr.stroke-width]="strokeWidthValue()"
        [style.color]="colorValue()"
        [class]="classNameValue()"
        [class.jr-icon--spin]="spinValue()"
        [class.jr-icon--pulse]="pulseValue()"
        [attr.aria-hidden]="isDecorative() ? 'true' : null"
        [attr.aria-label]="isDecorative() ? null : accessibleLabel()"
        [attr.role]="isDecorative() ? null : 'img'"
        focusable="false"
      >
        @if (titleValue()) {
          <title>{{ titleValue() }}</title>
        }
        @for (node of definition.nodes; track $index) {
          @switch (node.type) {
            @case ('path') {
              <path
                [attr.d]="node.attributes.d"
                [attr.fill]="node.attributes.fill"
                [attr.stroke]="node.attributes.stroke"
                [attr.stroke-width]="node.attributes.strokeWidth"
                [attr.stroke-linecap]="node.attributes.strokeLinecap"
                [attr.stroke-linejoin]="node.attributes.strokeLinejoin"
              />
            }
            @case ('circle') {
              <circle
                [attr.cx]="node.attributes.cx"
                [attr.cy]="node.attributes.cy"
                [attr.r]="node.attributes.r"
                [attr.fill]="node.attributes.fill"
                [attr.stroke]="node.attributes.stroke"
                [attr.stroke-width]="node.attributes.strokeWidth"
              />
            }
            @case ('line') {
              <line
                [attr.x1]="node.attributes.x1"
                [attr.y1]="node.attributes.y1"
                [attr.x2]="node.attributes.x2"
                [attr.y2]="node.attributes.y2"
                [attr.stroke]="node.attributes.stroke"
                [attr.stroke-width]="node.attributes.strokeWidth"
              />
            }
            @case ('polyline') {
              <polyline
                [attr.points]="node.attributes.points"
                [attr.fill]="node.attributes.fill"
                [attr.stroke]="node.attributes.stroke"
                [attr.stroke-width]="node.attributes.strokeWidth"
              />
            }
            @case ('rect') {
              <rect
                [attr.x]="node.attributes.x"
                [attr.y]="node.attributes.y"
                [attr.width]="node.attributes.width"
                [attr.height]="node.attributes.height"
                [attr.rx]="node.attributes.rx"
                [attr.ry]="node.attributes.ry"
                [attr.fill]="node.attributes.fill"
                [attr.stroke]="node.attributes.stroke"
                [attr.stroke-width]="node.attributes.strokeWidth"
              />
            }
          }
        }
      </svg>
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      width: max-content;
      height: max-content;
      line-height: 0;
      vertical-align: middle;
    }

    svg {
      display: block;
      flex: none;
      overflow: visible;
    }

    .jr-icon--spin {
      animation: jr-icon-spin 1.2s linear infinite;
    }

    .jr-icon--pulse {
      animation: jr-icon-pulse 1.4s ease-in-out infinite;
    }

    @keyframes jr-icon-spin {
      to {
        transform: rotate(360deg);
      }
    }

    @keyframes jr-icon-pulse {
      0%,
      100% {
        opacity: 1;
        transform: scale(1);
      }
      50% {
        opacity: 0.55;
        transform: scale(0.9);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .jr-icon--spin,
      .jr-icon--pulse {
        animation: none;
      }
    }
  `,
})
export class JrIconComponent {
  readonly #registry = inject(JrIconRegistry);

  protected readonly nameValue = signal<string | undefined>(undefined);
  protected readonly iconValue = signal<IconDefinition | undefined>(undefined);
  protected readonly sizeValue = signal<SvgLength>(DEFAULT_ICON_SIZE);
  protected readonly widthValue = signal<SvgLength | undefined>(undefined);
  protected readonly heightValue = signal<SvgLength | undefined>(undefined);
  protected readonly strokeWidthValue = signal<SvgLength>(DEFAULT_ICON_STROKE_WIDTH);
  protected readonly colorValue = signal('currentColor');
  protected readonly labelValue = signal<string | undefined>(undefined);
  protected readonly decorativeValue = signal(false);
  protected readonly titleValue = signal<string | undefined>(undefined);
  protected readonly spinValue = signal(false);
  protected readonly pulseValue = signal(false);
  protected readonly classNameValue = signal('');

  protected readonly resolvedIcon = computed(
    () =>
      this.iconValue() ??
      (this.nameValue() ? this.#registry.get(this.nameValue() as string) : undefined),
  );
  protected readonly resolvedWidth = computed(() => this.widthValue() ?? this.sizeValue());
  protected readonly resolvedHeight = computed(() => this.heightValue() ?? this.sizeValue());
  protected readonly accessibleLabel = computed(
    () => this.labelValue()?.trim() || this.titleValue()?.trim(),
  );
  protected readonly isDecorative = computed(
    () => this.decorativeValue() || !this.accessibleLabel(),
  );

  @Input()
  set name(value: string | undefined) {
    this.nameValue.set(value);
  }

  @Input()
  set icon(value: IconDefinition | undefined) {
    this.iconValue.set(value);
  }

  @Input()
  set size(value: SvgLength) {
    this.sizeValue.set(value);
  }

  @Input()
  set width(value: SvgLength | undefined) {
    this.widthValue.set(value);
  }

  @Input()
  set height(value: SvgLength | undefined) {
    this.heightValue.set(value);
  }

  @Input()
  set strokeWidth(value: SvgLength) {
    this.strokeWidthValue.set(value);
  }

  @Input()
  set color(value: string) {
    this.colorValue.set(value);
  }

  @Input()
  set label(value: string | undefined) {
    this.labelValue.set(value);
  }

  @Input({ transform: booleanAttribute })
  set decorative(value: boolean) {
    this.decorativeValue.set(value);
  }

  @Input()
  set title(value: string | undefined) {
    this.titleValue.set(value);
  }

  @Input({ transform: booleanAttribute })
  set spin(value: boolean) {
    this.spinValue.set(value);
  }

  @Input({ transform: booleanAttribute })
  set pulse(value: boolean) {
    this.pulseValue.set(value);
  }

  @Input({ alias: 'class' })
  set className(value: string) {
    this.classNameValue.set(value);
  }
}
