# Lobox Multi-Select Dropdown Component

A reusable React TypeScript multi-select dropdown component with the ability to add custom options and modern SCSS styling.

## Features

- ✅ **Multi-select functionality** with visual selection tags
- ✅ **Add custom options** by typing and pressing Enter
- ✅ **Click outside to close** dropdown behavior
- ✅ **Keyboard navigation** support (Backspace to remove last item)
- ✅ **TypeScript support** with full type safety
- ✅ **SCSS styling** with modern, responsive design
- ✅ **Reusable component** architecture
- ✅ **Emoji support** for options
- ✅ **Responsive design** for mobile devices

## Design Implementation

The component closely follows the provided design mockup with:
- Rounded corners and modern styling
- Clean visual hierarchy
- Selected items displayed as removable tags
- Dropdown arrow indicator
- Smooth animations and transitions
- Color scheme matching the design requirements

## Installation & Setup

1. Clone the repository:
```bash
git clone https://github.com/rami-sy/MultiSelectDropdown.git
cd lobox-multi-select
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view in the browser.

## Component Usage

### Basic Usage

```tsx
import MultiSelectDropdown from './components/MultiSelectDropdown';
import { Option } from './components/MultiSelectDropdown/types';

const [selectedOptions, setSelectedOptions] = useState<Option[]>([]);

const options: Option[] = [
  { id: 'science', label: 'Science', emoji: '🧪' },
  { id: 'art', label: 'Art', emoji: '🎨' },
  { id: 'sport', label: 'Sport', emoji: '⚽' },
];

<MultiSelectDropdown
  options={options}
  selectedOptions={selectedOptions}
  onSelectionChange={setSelectedOptions}
  placeholder="Select options..."
  allowCustomOptions={true}
/>
```

### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `options` | `Option[]` | Yes | - | Array of available options |
| `selectedOptions` | `Option[]` | Yes | - | Array of currently selected options |
| `onSelectionChange` | `(options: Option[]) => void` | Yes | - | Callback when selection changes |
| `placeholder` | `string` | No | "Select options..." | Placeholder text |
| `allowCustomOptions` | `boolean` | No | `true` | Allow adding custom options |
| `className` | `string` | No | `""` | Additional CSS class |
| `disabled` | `boolean` | No | `false` | Disable the component |

### Option Interface

```tsx
interface Option {
  id: string;
  label: string;
  emoji?: string;
}
```

## Key Features Implementation

### Adding Custom Options
- Type in the input field and press Enter to add a new option
- Prevents duplicate options
- Custom options get unique IDs with timestamp

### Keyboard Navigation
- **Enter**: Add custom option or select highlighted option
- **Backspace**: Remove last selected option when input is empty

### Click Outside to Close
- Uses React refs and event listeners
- Automatically closes dropdown when clicking outside
- Clears search term when closing

### Responsive Design
- Mobile-friendly styling
- Adaptive font sizes and spacing
- Touch-friendly interaction areas

## Technical Specifications

- **React**: 18.2.0+
- **TypeScript**: 4.9.5+
- **SCSS**: 1.69.0+
- **Node.js**: 18+ (recommended)

## Assignment Requirements Compliance

✅ **ReactJS**: Built with React 18 and functional components  
✅ **Reusable Code**: Component is fully reusable with props interface  
✅ **TypeScript**: Full TypeScript implementation with type safety  
✅ **SCSS**: Modern SCSS styling matching the design mockup  
✅ **Multi-select**: Full multi-select functionality with visual tags  
✅ **Add New Items**: Type and press Enter to add custom options  
✅ **Click Outside**: Dropdown closes when clicking outside  

## Demo

The application includes a comprehensive demo page showcasing:
- Interactive component usage
- Feature list
- Code examples
- Responsive design demonstration

## Notes

Built this over a 2 days - tried to keep it simple but functional. The component handles most edge cases I could think of, but there's always room for improvement!
