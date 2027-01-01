'use client'
// components
import Button from "../button/button.component";

// styles
import "./icon-button.styles.scss";

// types
import type { IconType } from "react-icons";
import type { ButtonProps } from "../button/types/button.types";

export interface IconButtonProps extends Omit<ButtonProps, 'children' | 'icon' | 'image' | 'label' | 'styleOptions' | 'variant'> {
  icon: IconType;
  /** What the button does, read by a screen reader: "Close", "Remove Europe". The icon has no words of its own. */
  label: string;
  /** Inside a line of text, a chip or a field, rather than beside a heading. */
  small?: boolean;
  /** `danger` for a button that takes something away: it turns red on hover. */
  variant?: 'greyscale' | 'danger';
}

/**
  * A button that is one icon and no words: the ✕ that closes a dialog, clears a field or removes a row. Muted until
  * pointed at. Square, so a row of them lines up: the smaller fields' height beside a heading (the icon the body type's size), the small type with a space step around it inside a line.
*/
const IconButton = ({
  icon,
  label,
  small = false,
  type = 'button',
  variant = 'greyscale',
  className,
  ...buttonProps
}: IconButtonProps) => (
  <Button
    { ...buttonProps }
    aria-label={ label }
    className={ [ 'icon-button', `icon-button--${ variant }`, small ? 'icon-button--small' : null, className ].filter( Boolean ).join( ' ' ) }
    icon={ icon }
    styleOptions={ [ 'text' ] }
    type={ type }
    variant={ variant }
  />
);

export default IconButton;
