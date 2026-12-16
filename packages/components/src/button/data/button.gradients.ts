import type { LinearGradientStop } from "../../linear-gradient/linear-gradient.component";
import type { ButtonVariant } from "../types/button.types";

/**
 * The stops of a Button's icon gradient. SVG gradients can't be set as backgrounds and animated like CSS
 * linear-gradients, so the icon's stops are swapped on hover instead, and each stop's class reads a theme role.
 *
 * A button's CSS gradient and its icon read the same six stops, `--gradient-<variant>-1` … `-6` (styles/_tokens): the
 * button shows stops 4–6 at rest and slides to 1–3 on hover, so the icon takes 4–6 at rest and 1–3 on hover, and the
 * two agree in either theme. The Microsoft sign-in buttons have no gradient, so no icon gradient either.
 */
export const buttonIconGradient = ( variant: ButtonVariant, hover: boolean ): LinearGradientStop[] | undefined => {
  if ( variant.startsWith( 'microsoft' ) ) return undefined;

  const stops = hover ? [ 1, 2, 3 ] : [ 4, 5, 6 ];
  return stops.map( ( stop ) => ( { colorClass: `stop-color-gradient-${ variant }-${ stop }` } ) );
};
