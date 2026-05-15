# PLAN.md — Romantic Proposal Web App

## Project Goal

Build a classy, playful, mobile-first romantic proposal website for my girlfriend.

The website should feel:

- Mature
- Elegant
- Personal
- Slightly funny
- Not childish
- Not overly flashy

The core idea is a proposal/date-invite page where she is asked:

> Would you like to go out with me this weekend?

There should be two buttons:

- Accept / Yes
- Reject / No

But the Reject/No button should playfully avoid being clicked, change text, move around, and eventually transform into a positive option.

Important: The website should be playful, not forceful. Add a small disclaimer line saying the real answer is always allowed in person.

---

## Target User Context

She is:

- Vietnamese
- 28 years old
- Working at Samsung
- Mature and professional

So the design should not look like a teenage love page. Avoid excessive pink, loud hearts, childish animations, or cheesy copy.

Use a clean premium style:

- Warm beige / off-white background
- Black or dark text
- Soft shadows
- Rounded cards
- Subtle animations
- Mobile-first layout

---

## Tech Stack

Use:

- React
- Vite
- Tailwind CSS
- Framer Motion
- Optional: lucide-react icons

Do not use a backend.
Do not use a database.
Do not add login/authentication unless simple local password gate is easy.

The app should be deployable on:

- Vercel
- Netlify

---

## Pages / Sections

Build this as a single-page app with multiple sections.

---

## 1. Landing Section

### Purpose

Introduce the page in a warm, elegant way.

### Content

```text
I made something small for you.
```

### Subtext

```text
A tiny corner of the internet, made only to make you smile.
```

### Button

```text
Open it
```

When clicked, smoothly reveal the next section.

### Acceptance Criteria

- Looks good on mobile
- Has subtle fade-in animation
- Button scrolls/reveals next section

---

## 2. Vietnamese Greeting Section

### Purpose

Add a respectful Vietnamese touch.

### Text

```text
Chào chị,
Em đã làm một điều nhỏ cho chị.
```

### English Translation

```text
Hello,
I made something small for you.
```

### Additional Line

```text
I hope this makes you smile, even just a little.
```

### Acceptance Criteria

- Vietnamese text should display correctly
- Typography should be elegant
- Keep this section minimal and respectful

---

## 3. Things I Admire About You Section

### Purpose

Make the website feel personal and mature.

Create 5 cards:

1. Your discipline
2. Your calm energy
3. Your smile
4. The way you carry yourself
5. The way you make ordinary moments feel special

### Card Copy

```text
Your discipline — I admire how seriously you handle your work and life.
```

```text
Your calm energy — You have a way of making things feel peaceful.
```

```text
Your smile — It changes the mood of the whole moment.
```

```text
The way you carry yourself — Confident, graceful, and quietly strong.
```

```text
Ordinary moments — Somehow, simple conversations with you feel special.
```

### Acceptance Criteria

- Cards should be responsive
- Use soft hover animation
- Avoid too many hearts/emojis

---

## 4. Main Proposal Section

### Purpose

This is the main interactive surprise.

### Heading

```text
I wanted to ask you something.
```

### Question

```text
Would you let me take you out for coffee or dinner this weekend?
```

### Buttons

Primary button:

```text
Yes, tell me the plan
```

Secondary button initial text:

```text
No
```

### Yes Button Behavior

On click, show success/final screen.

### No Button Behavior

The No button should:

- Move to a random safe position inside the viewport on hover or click
- Never go outside the screen
- Change text each time
- Eventually transform into a positive option

### No Button Text Sequence

1. No
2. Are you sure?
3. Think again
4. Wrong button
5. Try the other one
6. Maybe coffee first?
7. I will bring dessert
8. Fine, yes

After the final state:

- The No button should become a positive button
- Clicking it should also show the success/final screen

### Disclaimer Below Buttons

```text
This website is biased. You can still say no in real life.
```

### Acceptance Criteria

- No button must remain visible and clickable on mobile
- No button movement should not break layout
- Works on both hover and click
- On mobile, clicking No should trigger the behavior because hover does not exist
- The disclaimer must be visible
- The interaction should feel funny, not aggressive

---

## 5. Final Success Section

### Purpose

Show the final cute response after she accepts.

### Text

```text
Good choice.
```

Then:

```text
I will plan something nice.
You just bring your smile.
```

Then show:

```text
Coffee first, dinner after?
```

Add a final small Vietnamese line:

```text
Cảm ơn chị vì đã xuất hiện trong cuộc sống của em.
```

Translation:

```text
Thank you for appearing in my life.
```

### Acceptance Criteria

- Show confetti or subtle celebration animation
- Do not use loud music
- Keep it classy
- Should look like a final card

---

## Optional Feature: Simple Password Gate

If easy, add a first screen with password input.

### Title

```text
This page is only for one person.
```

### Placeholder

```text
Enter the secret word
```

Password can be configured in a constant:

```js
const SECRET = "your-secret-here";
```

If wrong:

```text
Almost. Try again.
```

If correct:

- Show landing section

### Acceptance Criteria

- Password should be easy to change in code
- Do not use real authentication
- Do not store any sensitive data

---

## Component Structure

Create these components:

```text
src/
  App.jsx
  main.jsx
  index.css
  components/
    PasswordGate.jsx
    Landing.jsx
    VietnameseGreeting.jsx
    AdmireCards.jsx
    ProposalSection.jsx
    FinalSuccess.jsx
```

If using TypeScript, use:

```text
src/
  App.tsx
  main.tsx
  index.css
  components/
    PasswordGate.tsx
    Landing.tsx
    VietnameseGreeting.tsx
    AdmireCards.tsx
    ProposalSection.tsx
    FinalSuccess.tsx
```

---

## Styling Guidelines

Use Tailwind CSS.

### Design Style

- Background: warm off-white / beige
- Text: near-black / dark gray
- Accent: soft rose or muted gold
- Buttons: rounded-full
- Cards: rounded-2xl
- Shadows: soft, not harsh
- Layout: centered, max-width around 900px
- Mobile-first spacing

### Avoid

- Neon colors
- Too much pink
- Too many hearts
- Loud animations
- Auto-playing music
- Overly childish fonts

---

## Animation Guidelines

Use Framer Motion for:

- Fade in sections
- Button hover scale
- Card hover lift
- Final success reveal
- Optional subtle floating particles

Do not overuse animation.

### Acceptance Criteria

- Animations should be smooth
- No jarring movement except the playful No button
- Page should remain performant on mobile

---

## No Button Movement Logic

Implement a safe random position function.

### Requirements

- Button should stay inside viewport
- Avoid top/bottom edges
- Avoid covering the main question too much
- On mobile, movement should still be usable
- Use fixed or absolute positioning carefully

### Pseudo Logic

```js
const moveNoButton = () => {
  const padding = 24;
  const buttonWidth = 180;
  const buttonHeight = 52;

  const maxX = window.innerWidth - buttonWidth - padding;
  const maxY = window.innerHeight - buttonHeight - padding;

  const x = Math.max(padding, Math.random() * maxX);
  const y = Math.max(padding, Math.random() * maxY);

  setNoButtonStyle({
    position: "fixed",
    left: `${x}px`,
    top: `${y}px`,
    zIndex: 50
  });
};
```

---

## Copywriting Rules

### Tone

- Mature
- Soft
- Respectful
- Playful
- Not desperate

### Do Not Use

- "Age is just a number"
- "You cannot reject me"
- "You have no choice"
- Too many baby/cute words

### Use

- "I admire you"
- "I made this for you"
- "Would you let me..."
- "This website is biased. You can still say no in real life."

---

## Final Testing Checklist

Before finishing, test:

- Mobile layout
- Desktop layout
- No button hover behavior
- No button click behavior
- Final accept screen
- Vietnamese characters rendering
- No horizontal scrolling
- No button stays inside viewport
- App builds successfully
- App can be deployed to Vercel

Run:

```bash
npm install
npm run dev
npm run build
```

Fix all errors before final response.

---

## Final Deliverable

Return:

1. Complete source code
2. Setup instructions
3. How to change:
   - Her name
   - Password
   - Proposal text
   - Date plan text
4. Deployment steps for Vercel

The final website should feel like a premium romantic digital card made by a coder, not a generic love template.

---

## Short Prompt To Give Antigravity

```text
Create a React + Tailwind + Framer Motion romantic proposal website using the requirements in PLAN.md. Make it mobile-first, elegant, mature, and playful. Implement the moving No button safely for mobile and desktop. Keep the copy respectful and include the Vietnamese lines exactly as written.
```
