'use client'
// components
import IconButton from "../icon-button/icon-button.component";

// styles
import "./chip.styles.scss";

// types
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { FaXmark } from "react-icons/fa6";

export interface ChipProps extends Omit<ComponentPropsWithoutRef<'span'>, 'children'> {
  children: ReactNode;
  /** The element it is: `li` inside a list of chips, `span` in a line, `div` on its own. */
  as?: 'span' | 'li' | 'div';
  /** Takes the chip away. Without it the chip has no ✕ and only shows the name. */
  onRemove?: () => void;
  /** What the ✕ does, read by a screen reader: "Remove Europe", "Clear project". Needed with `onRemove`. */
  removeLabel?: string;
  /** `greyscale` for a ✕ that clears a picked value rather than taking an item out of a list. */
  removeVariant?: 'greyscale' | 'danger';
  /** Greys the ✕ while a save is under way. */
  disabled?: boolean;
}

/**
  * A chosen name shown as a small box, with a ✕ that takes it away: a film picked for an offer, a territory a budget
  * covers, a person a follow-up went to. The smaller fields' height, border and corner, so it lines up beside them.
*/
const Chip = ({
  children,
  as: Element = 'span',
  onRemove,
  removeLabel,
  removeVariant = 'danger',
  disabled,
  className,
  ...props
}: ChipProps) => (
  <Element className={ [ 'chip', onRemove ? 'chip--removable' : '', className ].filter(Boolean).join(' ') } { ...props }>
    <span className="chip_name">{ children }</span>
    { onRemove && (
      <IconButton small disabled={ disabled } icon={ FaXmark } label={ removeLabel ?? 'Remove' } variant={ removeVariant }
        onClick={ onRemove } />
    ) }
  </Element>
);

export default Chip;
