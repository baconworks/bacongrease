'use client'
// components
import { FaChevronDown } from "react-icons/fa";
import Button from "../button/button.component";

// styles
import "./menu-button.styles.scss";

// types
import type { IconType } from "react-icons";
import type { ButtonProps } from "../button/types/button.types";

export interface MenuButtonProps extends Omit<ButtonProps, 'children' | 'icon' | 'image' | 'styleOptions' | 'variant'> {
  /** How many of the panel's choices are in force. Shown as a badge; nothing at zero. */
  count?: number;
  /** Icon to the left of the label. */
  icon?: IconType;
  label: string;
  /** Whether the panel it opens is open. */
  open: boolean;
  /** The smaller fields' height, for a row of smaller controls (a row of chips). */
  small?: boolean;
}

/**
  * A button that opens a panel or a menu, drawn as a field so it sits in a row with a search box or a select: an icon,
  * the label, a count of what is chosen, and a chevron. The caller owns the panel (`Dropdown`) and passes this button's
  * `ref` to it as `targetRef`.
*/
const MenuButton = ({
  count = 0,
  icon: LeadingIcon,
  label,
  open,
  small = false,
  type = 'button',
  ...buttonProps
}: MenuButtonProps) => (
  <Button
    aria-haspopup="true"
    { ...buttonProps }
    aria-expanded={ open }
    styleOptions={ small ? [ 'control', 'small' ] : [ 'control' ] }
    type={ type }
  >
    { LeadingIcon && <LeadingIcon aria-hidden="true" className="menu-button_icon" /> }
    { label }
    { count > 0 && <span className="menu-button_count">{ count }</span> }
    <FaChevronDown aria-hidden="true" className="menu-button_chevron" />
  </Button>
);

export default MenuButton;
