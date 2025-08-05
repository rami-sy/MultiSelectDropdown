import React, { useState } from 'react';
import MultiSelectDropdown from './components/MultiSelectDropdown';
import './App.scss';

import { Option } from './components/MultiSelectDropdown/types';

// Main app component - pretty straightforward
const App: React.FC = () => {
  // start with science selected by default (who doesn't love science?)
  const [selectedOptions, setSelectedOptions] = useState<Option[]>([
    { id: 'science', label: 'Yeeeah, science!', emoji: '🧪' }
  ]);


  // predefined options with emojis - kept it simple
  const defaultOptions: Option[] = [
    { id: 'education', label: 'Education', emoji: '🎓' },
    { id: 'science', label: 'Yeeeah, science!', emoji: '🧪' }, // breaking bad reference lol
    { id: 'art', label: 'Art', emoji: '🎨' },
    { id: 'sport', label: 'Sport', emoji: '⚽' },
    { id: 'games', label: 'Games', emoji: '🎮' },
    { id: 'health', label: 'Health', emoji: '🩺' },
  ];


  const handleSelectionChange = (newSelection: Option[]) => {
    // console.log('Selection changed:', newSelection); // debugging
    setSelectedOptions(newSelection);
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>Lobox Multi-Select Dropdown</h1>
          <p>A reusable React TypeScript component with SCSS styling</p>
        </header>

        <main className="main">
          <div className="demo-section">
            <h2>Interactive Demo</h2>
            <div className="dropdown-container">
              <label htmlFor="multi-select" className="label">
                Select your interests:
              </label>
              <MultiSelectDropdown
                options={defaultOptions}
                selectedOptions={selectedOptions}
                onSelectionChange={handleSelectionChange}
                placeholder="Choose from categories or add your own..."
                allowCustomOptions={true}
                className="demo-dropdown"
              />
            </div>

            <div className="selected-display">
              <h3>Selected Options:</h3>
              
              {selectedOptions.length > 0 ? (
                <ul className="selected-list">
                  {selectedOptions.map(option => (

                    <li key={option.id} className="selected-item">
                      {option.emoji && <span className="emoji">{option.emoji}</span>}
                      <span className="label">{option.label}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="no-selection">No options selected</p>
              )}
            </div>
          </div>

          <div className="features-section">
            <h2>Features</h2>
            <ul className="features-list">
              <li>✅ Multi-select functionality with visual tags</li>
              <li>✅ Add custom options by typing and pressing Enter</li>
              <li>✅ Click outside to close dropdown</li>
              <li>✅ Keyboard navigation support</li>
              <li>✅ TypeScript support with full type safety</li>
              <li>✅ SCSS styling with modern design</li>
              <li>✅ Responsive design for mobile devices</li>
              <li>✅ Reusable component architechture</li>
            </ul>
          </div>

          <div className="usage-section">
            <h2>Usage Example</h2>
            <pre className="code-block">
              <code>{`import MultiSelectDropdown from './components/MultiSelectDropdown';
                    import { Option } from './components/MultiSelectDropdown/types';

                    const [selectedOptions, setSelectedOptions] = useState<Option[]>([]);

                    const options: Option[] = [
                    { id: 'option1', label: 'Option 1', emoji: '🎯' },
                    { id: 'option2', label: 'Option 2', emoji: '🚀' },
                    ];

                    <MultiSelectDropdown
                    options={options}
                    selectedOptions={selectedOptions}
                    onSelectionChange={setSelectedOptions}
                    placeholder="Select options..."
                    allowCustomOptions={true}
                    />`}</code>
            </pre>
          </div>
        </main>

        <footer className="footer">
          <p>Built with React, TypeScript, and SCSS for the Lobox assignment</p>
        </footer>
      </div>
    </div>
);
};

export default App;