# Component Documentation

## Overview
This document provides detailed information about the components used in the Billing Checkout UI.

---

## 1. App.js

**Purpose**: Main application component that orchestrates the page layout.

**Responsibilities**:
- Renders the page header with logo and navigation
- Manages the main two-column layout
- Integrates BillingForm and OrderSummary components

**Props**: None

**State**: None (stateless component)

**Structure**:
```
App
├── Page Header
│   ├── Logo & Title
│   └── User Controls (avatars, zoom, buttons)
└── Main Content
    └── Checkout Container (2-column layout)
        ├── BillingForm
        └── OrderSummary
```

---

## 2. BillingForm.js

**Purpose**: Displays and manages the billing information form.

**Location**: `src/components/BillingForm.js`

**Responsibilities**:
- Render form fields for billing information
- Manage form state for all input fields
- Handle form submission and reset

**Props**: None

**State**:
```javascript
{
  companyName: '',
  email: '',
  gstNumber: '',
  panNumber: '',
  premiseHouseNo: '',
  street: '',
  state: '',
  city: '',
  country: '',
  pinCode: ''
}
```

**Form Fields**:
| Field | Type | Required | Placeholder |
|-------|------|----------|-------------|
| Company Name | text | Yes | company |
| Email | email | Yes | abhigyan.parmyavegmenter.com |
| GST Number | text | No | GST Number |
| PAN Number | text | No | PAN Number |
| Premise/House No. | text | Yes | Premise/House no. |
| Street | text | Yes | Street |
| State | select | Yes | Select state |
| City | select | Yes | Select city |
| Country | text | Yes | India |
| Pin Code | text | Yes | Pincode |

**Methods**:
- `handleChange(e)`: Updates form state when input changes
- `handleSave()`: Logs form data (can be extended for API call)
- `handleCancel()`: Resets form to initial state

**Styling**: `src/styles/BillingForm.css`

---

## 3. OrderSummary.js

**Purpose**: Displays order summary, pricing, and billing options.

**Location**: `src/components/OrderSummary.js`

**Responsibilities**:
- Display pricing plan information
- Manage coupon code input and application
- Calculate and display tax breakdown
- Show wallet balance section

**Props**: None

**State**:
```javascript
{
  couponCode: '',           // Current coupon input
  appliedCoupon: 'ANNUAL$50' // Applied coupon display
}
```

**Key Features**:
1. **Pricing Display**:
   - Monthly price: ₹4,999
   - Plan type: Startup
   - Credits included: 5,000 creditnotes

2. **Tax Calculation**:
   - Subtotal: ₹14,998.00
   - Tax Rate: 18% (GST)
   - Tax Amount: Automatically calculated
   - Total Due: Subtotal + Tax

3. **Coupon System**:
   - Input field for coupon code
   - Apply button to activate coupon
   - Display applied coupon with remove option

4. **Wallet Section**:
   - Shows wallet balance status
   - Displays user avatar (initial "T")

**Methods**:
- `handleApplyCoupon()`: Applies entered coupon code
- `handleRemoveCoupon()`: Removes applied coupon
- Tax calculation: `subtotal * 0.18`
- Total calculation: `subtotal + tax`

**Styling**: `src/styles/OrderSummary.css`

---

## CSS Structure

### App.css
- **Page Header**: Logo, navigation, user controls
- **Main Layout**: Two-column grid layout with responsive breakpoints
- **Responsive Design**:
  - Desktop (1024px+): Two columns
  - Tablet (768-1023px): Single column
  - Mobile (480-767px): Single column with adjustments
  - Small Mobile (<480px): Extra compact layout

### BillingForm.css
- **Form Layout**: Grid-based form with 2-column input fields
- **Form Elements**: Styled inputs, selects, and labels
- **Buttons**: Cancel (secondary) and Save (primary) buttons
- **Responsive**: Adjusts to single column on smaller screens

### OrderSummary.css
- **Sections**: Pricing plan, wallet, coupon, and breakdown sections
- **Pricing Display**: Large, prominent price display
- **Buttons**: Styled action buttons with hover states
- **Breakdown Table**: Subtotal, tax, and total display
- **Responsive**: Adapts to different screen sizes

---

## Data Flow

```
App
├── Renders Header
└── Renders Checkout Container
    ├── BillingForm
    │   ├── State: Form field values
    │   ├── Events: handleChange, handleSave, handleCancel
    │   └── Output: Console log of form data
    │
    └── OrderSummary
        ├── State: Coupon input and applied coupon
        ├── Events: handleApplyCoupon, handleRemoveCoupon
        ├── Calculations: Tax (18% GST), Total
        └── Display: Pricing breakdown
```

---

## Styling Conventions

### Colors
- **Primary Blue**: `#007bff` - Buttons, active states
- **Dark Gray**: `#333` - Text, headings
- **Light Gray**: `#f0f0f0` - Backgrounds
- **Border Gray**: `#d0d0d0` - Input borders
- **Text Gray**: `#666` - Secondary text

### Spacing
- **Small**: 4px, 6px, 8px
- **Medium**: 12px, 16px
- **Large**: 20px, 24px, 28px

### Border Radius
- **Small**: 2px
- **Medium**: 4px
- **Large**: 8px

### Shadows
- **Subtle**: `0 2px 4px rgba(0, 0, 0, 0.05)`
- **Medium**: `0 2px 8px rgba(0, 0, 0, 0.08)`

---

## Future Enhancements

1. **Form Validation**
   - Add email validation
   - Add required field validation
   - Show error messages

2. **API Integration**
   - Connect to backend for form submission
   - Fetch coupon validation
   - Process payment

3. **State Management**
   - Implement Redux/Zustand for global state
   - Persist form data in localStorage
   - Handle form state across pages

4. **Accessibility**
   - Add ARIA labels
   - Improve keyboard navigation
   - Add focus indicators

5. **Testing**
   - Unit tests with Jest
   - Component tests with React Testing Library
   - Integration tests

6. **Performance**
   - Implement code splitting
   - Add lazy loading
   - Optimize re-renders with useMemo/useCallback

---

## File Locations

```
src/
├── App.js                              # Main component
├── index.js                            # Entry point
├── index.css                           # Global styles
├── components/
│   ├── BillingForm.js                 # Billing form component
│   └── OrderSummary.js                # Order summary component
└── styles/
    ├── App.css                        # App styles
    ├── BillingForm.css                # Form styles
    └── OrderSummary.css               # Summary styles
```

---

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm start
   ```

3. **Build for production**
   ```bash
   npm build
   ```

4. **Run tests**
   ```bash
   npm test
   ```

---

**Last Updated**: May 21, 2026
