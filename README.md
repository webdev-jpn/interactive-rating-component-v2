# Frontend Mentor - Interactive rating component solution

This is a solution to the [Interactive rating component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI).

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [AI Collaboration](#ai-collaboration)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Select and submit a number rating
- See the "Thank you" card state after submitting a rating

### Screenshot

![](./screenshot.png)

## My process

### Built with

- Semantic HTML5 markup
- Sass/SCSS (BEM methodology, Mixins, Functions)
- Flexbox
- Mobile-first workflow
- Vanilla JavaScript

### What I learned

During this project, I focused on writing scalable SCSS and secure Vanilla JavaScript:

- **Design & Layout Adjustment:** While the Figma specs indicated 32px padding for the card component, I adjusted it to 36px in SCSS to perfectly align with the actual visual space of the text elements.
- **JavaScript Security (XSS Prevention):** Used `textContent` instead of `innerHTML` to safely inject selected ratings into the DOM without security risks.
- **State Management:** Handled active button states accurately using `classList.add()` instead of `toggle()` to prevent state desynchronization.

## AI Collaboration

- Collaborated with AI to refine JavaScript security practices (`textContent` vs `innerHTML`), review code architecture, and resolve edge-case UI behaviors.
