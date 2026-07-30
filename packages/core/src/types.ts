/** Categories included in the initial JR Icons taxonomy. */
export type IconCategory =
  | 'actions'
  | 'application'
  | 'business'
  | 'communication'
  | 'education'
  | 'navigation'
  | 'people'
  | 'places'
  | 'status';

export type SvgLength = number | string;
export type StrokeLinecap = 'round' | 'butt' | 'square';
export type StrokeLinejoin = 'round' | 'miter' | 'bevel';

interface StrokeAttributes {
  readonly fill?: string;
  readonly stroke?: string;
  readonly strokeWidth?: SvgLength;
  readonly strokeLinecap?: StrokeLinecap;
  readonly strokeLinejoin?: StrokeLinejoin;
}

/** A safe, serializable SVG drawing primitive. */
export type IconNode =
  | {
      readonly type: 'path';
      readonly attributes: Readonly<{ d: string } & StrokeAttributes>;
    }
  | {
      readonly type: 'circle';
      readonly attributes: Readonly<
        { cx: SvgLength; cy: SvgLength; r: SvgLength } & StrokeAttributes
      >;
    }
  | {
      readonly type: 'line';
      readonly attributes: Readonly<
        { x1: SvgLength; y1: SvgLength; x2: SvgLength; y2: SvgLength } & StrokeAttributes
      >;
    }
  | {
      readonly type: 'polyline';
      readonly attributes: Readonly<{ points: string } & StrokeAttributes>;
    }
  | {
      readonly type: 'rect';
      readonly attributes: Readonly<
        {
          x: SvgLength;
          y: SvgLength;
          width: SvgLength;
          height: SvgLength;
          rx?: SvgLength;
          ry?: SvgLength;
        } & StrokeAttributes
      >;
    };

/** Search and documentation data associated with an icon. */
export interface IconMetadata {
  readonly category: IconCategory;
  readonly tags: readonly string[];
}

/** Immutable, framework-neutral representation of an SVG icon. */
export interface IconDefinition extends IconMetadata {
  readonly name: string;
  readonly displayName: string;
  readonly viewBox: string;
  readonly nodes: readonly IconNode[];
}

export interface IconSearchOptions {
  readonly query?: string;
  readonly category?: IconCategory;
  readonly tags?: readonly string[];
}

export interface IconValidationResult {
  readonly valid: boolean;
  readonly errors: readonly string[];
}

export interface AccessibleSvgOptions {
  readonly label?: string;
  readonly title?: string;
  readonly decorative?: boolean;
}

export type AccessibleSvgAttributes = Readonly<
  Record<'aria-hidden' | 'aria-label' | 'focusable' | 'role', string | undefined>
>;

export interface SvgSerializationOptions extends AccessibleSvgOptions {
  readonly size?: SvgLength;
  readonly width?: SvgLength;
  readonly height?: SvgLength;
  readonly color?: string;
  readonly strokeWidth?: SvgLength;
  readonly className?: string;
}
