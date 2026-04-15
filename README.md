## What did you build and why? What did you deliberately cut?

I built a **car recommendation web application** that helps users quickly find suitable cars based on structured inputs like budget, fuel type, usage, priority, and body type.

The core idea was to solve a **decision-making problem** for a confused buyer. Instead of overwhelming users with options, the system returns:
- A **best match**
- Up to **2 alternative (fallback) options**

This ensures users always see meaningful suggestions, even if exact matches are limited.

### Deliberately Cut
- ❌ Free-text/NLP-based search (less reliable in limited time)
- ❌ Database integration (used JSON for speed and simplicity)
- ❌ Authentication / user accounts
- ❌ Advanced filtering (brand, transmission, etc.)
- ❌ Over-engineered UI frameworks

I focused on a **tight, opinionated MVP** that works end-to-end.

---

## What’s your tech stack and why did you pick it?

### Frontend
- **React (Vite)**  
  → Fast setup, minimal boilerplate, ideal for quick iteration

### Backend
- **Node.js + Express**  
  → Lightweight, easy to build APIs quickly

### Data
- **Static JSON file**  
  → Avoided DB overhead, faster to implement and sufficient for MVP

### Communication
- **Axios**  
  → Simple API integration

### Why this stack?
- Optimized for **speed of execution**
- Minimal setup friction
- Easy to explain and extend

---

## What did you delegate to AI tools vs. do manually? Where did the tools help most?

### Delegated to AI (Cursor)
- Initial backend scaffolding (Express server, routes)
- Basic React component structure
- UI improvements (spacing, layout, styling suggestions)

### Done Manually
- Recommendation logic (scoring system)
- Fallback mechanism (handling partial matches)
- Data cleaning before API calls
- UX decisions (structured filters vs text input)
- Final refinements and debugging

### Where AI helped most
- Speeding up boilerplate code
- Generating UI structure quickly
- Iterating on layout improvements

---

## Where did they get in the way?

- Occasionally generated **overcomplicated or generic code**
- Suggested logic without context of my product goals
- Required **manual correction for accuracy and simplicity**

I had to:
- Refine prompts to be more specific
- Reject or modify outputs
- Take control for core logic implementation

This reinforced that AI is best used as a **co-pilot, not an autopilot**.

---

## If you had another 4 hours, what would you add?

### 1. Smarter Input (AI/NLP)
- Allow users to type:
  > “Family car under 10 lakh”
- Convert into structured filters automatically

### 2. Explanation Layer
- Show:
  > “Recommended because it matches your budget and fuel preference”

### 3. UI Enhancements
- Car images
- Better card design (modern UI)
- Responsive layout

### 4. Advanced Filtering
- Transmission
- Seating capacity
- Brand preferences

### 5. Deployment
- Deploy frontend (Vercel)
- Deploy backend (Render)

---

## Summary

I focused on:
- Shipping a **working, useful MVP**
- Making **clear product decisions**
- Using AI **strategically, not blindly**
- Keeping the system **simple, explainable, and extensible**