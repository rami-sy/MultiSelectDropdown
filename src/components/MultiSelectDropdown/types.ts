// Basic option interface
export interface Option {
  id: string;
  label: string;
  emoji?: string; // optional emoji for visual appeal
}


// Main component props
export interface MultiSelectDropdownProps {
  options: Option[];
  selectedOptions: Option[];
  onSelectionChange: (selectedOptions: Option[]) => void;
  placeholder?: string;
  allowCustomOptions?: boolean;
  className?: string;
  disabled?: boolean;
}