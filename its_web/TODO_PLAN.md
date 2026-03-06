# Header.jsx Update Plan

## Information Gathered
- Current Header.jsx location: `frontend/src/components/layouts/Header.jsx`
- User roles available: admin, officer, judiciary, ministry, natisadmin
- Auth context provides: user, logout, isJudiciary, isNaTISAdmin, isAdmin, isOfficer
- Sidebar has similar navigation items that should be reflected in Header
- Current Header has: toggle sidebar, dark mode toggle, notifications, settings, user profile

## Plan
### 1. Add Search Functionality
- Add search input with icon
- Search can filter/search tickets, vehicles, users based on role

### 2. Add Quick Actions Dropdown
- Quick Issue Ticket button
- Quick Search button
- Quick Report button (role-based)

### 3. Add User Dropdown Menu
- Profile view
- Settings link
- Sign Out button with logout functionality

### 4. Add Breadcrumbs
- Show navigation path based on current page
- Support nested navigation like Analytics > Overview

### 5. Enhance Page Titles
- Add missing page titles (natis_registration, ministry_dashboard)
- Improve role-based title display

### 6. Add Role-Based Elements
- Show role-specific quick actions
- Ministry dashboard link for ministry users

### 7. Enhance Styling
- Improve layout spacing
- Add hover effects
- Better mobile responsiveness

## Files to be Edited
- `frontend/src/components/layouts/Header.jsx` - Main update

## Followup Steps
- Test the component in development mode
- Verify all links and functionality work correctly
- Test dark mode toggle
- Verify logout functionality

