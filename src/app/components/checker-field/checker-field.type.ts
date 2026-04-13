export type ActionType = 'save' | 'remove' | 'cancel';
export type TooltipPlacement = 'top' | 'bottom' | 'right' | 'left';
export type ValueType = 'image' | 'text';
export interface CheckerFieldOutput {
  field: string;
  reason: string;
  checked: boolean;
  action: ActionType;
}
