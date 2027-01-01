'use client'
// components
import IconButton from "../icon-button/icon-button.component";

// styles
import "./chip.styles.scss";

// types
import type { HTMLAttributes, MouseEventHandler, ReactNode, Ref } from "react";
import { FaXmark } from "react-icons/fa6";

export interface ChipProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'onClick'> {
  children: ReactNode;
  /** The element it is when it is not pressed: `li` inside a list of chips, `span` in a line, `div` on its own. */
  as?: 'span' | 'li' | 'div';
  /** Takes the chip away. Without it the chip has no ✕ and only shows the name. Not with `onClick`. */
  onRemove?: () => void;
  /** What the ✕ does, read by a screen reader: "Remove Europe", "Clear project". Needed with `onRemove`. */
  removeLabel?: string;
  /** `greyscale` for a ✕ that clears a picked value rather than taking an item out of a list. */
  removeVariant?: 'greyscale' | 'danger';
  /** Pressing the chip picks it (a filter, a choice): the chip is a button. Not with `onRemove`. */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** On a chip pressed to pick: whether it is picked. Shown in the accent, and told to a screen reader. */
  selected?: boolean;
  /** Greys the chip's button (the ✕, or the chip itself when it is pressed) while a save is under way. */
  disabled?: boolean;
  ref?: Ref<HTMLElement>;
}

/**
  * A name shown as a small box. A chosen one carries a ✕ that takes it away (a film picked for an offer, a territory a
  * budget covers, a filter on a list); one pressed to pick is a button that shows whether it is picked (a contact group, a
  * type of material). The smaller fields' height, border and corner, so it lines up beside them.
*/
const Chip = ({
  children,
  as: Element = 'span',
  onRemove,
  removeLabel,
  removeVariant = 'danger',
  onClick,
  selected,
  disabled,
  className,
  ref,
  ...props
}: ChipProps) => {
  if (onClick) {
    return (
      <button
        type="button"
        ref={ ref as Ref<HTMLButtonElement> }
        className={ [ 'chip', 'chip--pressable', selected ? 'chip--selected' : '', className ].filter(Boolean).join(' ') }
        aria-pressed={ selected }
        disabled={ disabled }
        onClick={ onClick }
        { ...props }
      >
        <span className="chip_name">{ children }</span>
      </button>
    );
  }

  return (
    <Element
      ref={ ref as Ref<never> }
      className={ [ 'chip', onRemove ? 'chip--removable' : '', className ].filter(Boolean).join(' ') }
      { ...props }
    >
      <span className="chip_name">{ children }</span>
      { onRemove && (
        <IconButton small disabled={ disabled } icon={ FaXmark } label={ removeLabel ?? 'Remove' } variant={ removeVariant }
          onClick={ onRemove } />
      ) }
    </Element>
  );
};

export default Chip;
