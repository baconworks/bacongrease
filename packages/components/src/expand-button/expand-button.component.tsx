'use client'
// components
import Icon from "../icon/icon.component";
import IconButton from "../icon-button/icon-button.component";

// styles
import "./expand-button.styles.scss";

// types
import type { ComponentPropsWithRef, MouseEventHandler, ReactNode } from "react";
import { FaChevronRight } from "react-icons/fa6";

type ButtonAttributes = Omit<ComponentPropsWithRef<'button'>, 'children' | 'onClick' | 'aria-expanded' | 'type'>;

export type ExpandButtonProps = ButtonAttributes & {
  /** Whether what it shows is showing. The arrow points down when it is, right when it is not; a screen reader is told. */
  open: boolean;
  /** Called on press with the click, so a button inside a clickable row can stop it reaching the row. */
  onToggle: MouseEventHandler<HTMLButtonElement>;
} & (
  | {
    /** The words the arrow follows: a group's name, a section's title. They are the button, so pressing either shows it. */
    label: ReactNode;
    iconOnly?: false;
  }
  | {
    /** Only the arrow, after words that are not part of it. `label` is then what a screen reader hears: "Europe". */
    iconOnly: true;
    label: string;
  }
);

/**
  * The arrow that shows or hides what is under a name: a group's rows, a section, a list of follow-ups. It points right
  * while hidden and turns down once shown, and always sits to the right of its name. With a `label` of words, the words
  * and the arrow are one button that takes its look from the line it sits in; with `iconOnly`, it is the small icon button.
*/
const ExpandButton = ({ open, onToggle, label, iconOnly, className, disabled, ...buttonProps }: ExpandButtonProps) => {
  if (iconOnly) {
    return (
      <IconButton
        { ...buttonProps }
        small
        icon={ FaChevronRight }
        label={ label }
        aria-expanded={ open }
        disabled={ disabled }
        onClick={ onToggle }
        className={ [ 'expand-button-icon', open ? 'expand-button--open' : null, className ].filter( Boolean ).join( ' ' ) }
      />
    );
  }

  return (
    <button
      { ...buttonProps }
      type="button"
      aria-expanded={ open }
      disabled={ disabled }
      onClick={ onToggle }
      className={ [ 'expand-button', open ? 'expand-button--open' : null, className ].filter( Boolean ).join( ' ' ) }
    >
      <span className="expand-button_label">{ label }</span>
      <Icon icon={ FaChevronRight } className="expand-button_arrow" aria-hidden />
    </button>
  );
};

export default ExpandButton;
