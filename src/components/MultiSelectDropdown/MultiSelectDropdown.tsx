import React, { useState, useRef, useEffect } from 'react';
import { MultiSelectDropdownProps, Option } from './types';
import './MultiSelectDropdown.scss';

// TODO: maybe add some animation later?
const MultiSelectDropdown: React.FC<MultiSelectDropdownProps> = ({
  options,
  selectedOptions,
  onSelectionChange,
  placeholder = "Select options...",
  allowCustomOptions = true,
  className = "",
  disabled = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [availableOptions, setAvailableOptions] = useState<Option[]>(options);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // console.log('Rendering dropdown with', selectedOptions.length, 'selected options'); // debug

  // Handle clicking outside to close dropdown - this was tricky to get right
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm('');
        // console.log('Clicked outside, closing dropdown'); // keeping this for debugging
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);


  // Update available options when props change
  useEffect(() => {
    setAvailableOptions(options);
  }, [options]);

  // Filter options based on search term
  const filteredOptions = availableOptions.filter(option =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase()) &&
    !selectedOptions.some(selected => selected.id === option.id)
  );

  const handleOptionSelect = (option: Option) => {
    // make sure we don't add duplicats
    if (!selectedOptions.some(selected => selected.id === option.id)) {
      onSelectionChange([...selectedOptions, option]);
    }
    setSearchTerm(''); // clear search after selecting
    if (inputRef.current) {
      inputRef.current.focus(); // keep focus on input
    }
  };

  const handleOptionRemove = (optionToRemove: Option) => {
    onSelectionChange(selectedOptions.filter(option => option.id !== optionToRemove.id));
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && searchTerm.trim() && allowCustomOptions) {
      event.preventDefault();
      
      // Check if option already exists - case insensative comparison
      const existingOption = availableOptions.find(
        option => option.label.toLowerCase() === searchTerm.trim().toLowerCase()
      );

      console.log('existingOption', existingOption);
      
      if (!existingOption) {
        // create new custom option with timestamp ID
        const newOption: Option = {
          id: `custom-${Date.now()}`, // using timestamp to ensure uniqueness
          label: searchTerm.trim()
        };
        
        setAvailableOptions(prev => [...prev, newOption]);
        handleOptionSelect(newOption);
      } else {
        handleOptionSelect(existingOption);
      }
    } else if (event.key === 'Backspace' && !searchTerm && selectedOptions.length > 0) {
      // Remove last selected option when backspace is pressed on empty input - nice UX touch
      const lastOption = selectedOptions[selectedOptions.length - 1];
      handleOptionRemove(lastOption);
    }
  };


  const handleDropdownClick = () => {
    if (!disabled) {

      setIsOpen(true);
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }
  };

  return (
    <div className={`multi-select-dropdown ${className} ${disabled ? 'disabled' : ''}`} ref={dropdownRef}>
      <div className="dropdown-trigger" onClick={handleDropdownClick}>
        <div className="selected-options">
          {selectedOptions.map(option => (
            <span key={option.id} className="selected-option">
              {option.emoji && <span className="option-emoji">{option.emoji}</span>}
              <span className="option-label">{option.label}</span>
              {!disabled && (<button
                  type="button"
                  className="remove-option"
                  onClick={(e) => {
                    e.stopPropagation(); // prevent dropdown from opening
                    handleOptionRemove(option);
                  }}
                  aria-label={`Remove ${option.label}`}
                >
                  ✓
                </button>
              )}
            </span>
          ))}
          <input
            ref={inputRef}
            type="text"
            className="search-input"
            placeholder={selectedOptions.length === 0 ? placeholder : ""}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsOpen(true)}
            disabled={disabled}
          />
        </div>
        <div className="dropdown-arrow">
          <svg
            width="14"
            height="8"
            viewBox="0 0 14 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={isOpen ? 'rotated' : ''}
          >
            <path
              d="M1 1L7 7L13 1"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {isOpen && (
        <div className="dropdown-menu">
          {filteredOptions.length > 0 ? (
            <ul className="options-list">
              {filteredOptions.map(option => (
                <li
                  key={option.id}
                  className="option-item"
                  onClick={() => handleOptionSelect(option)}
                >
                  {option.emoji && <span className="option-emoji">{option.emoji}</span>}
                  <span className="option-label">{option.label}</span>
                </li>
              ))}
            </ul>
          ) : searchTerm && allowCustomOptions ? (
            <div className="no-options">
              <div className="add-custom-option" onClick={() => {
                // TODO: maybe add some validation here?
                const newOption: Option = {
                  id: `custom-${Date.now()}`, // simple but effective
                  label: searchTerm.trim()
                };
                // console.log('newOption', newOption);
                setAvailableOptions(prev => [...prev, newOption]);
                handleOptionSelect(newOption);
              }}>
                Add "{searchTerm}"
              </div>
            </div>
          ) : (
            <div className="no-options">No options availabe</div>
          )}
        </div>
      )}
    </div>
  );
};

export default MultiSelectDropdown;