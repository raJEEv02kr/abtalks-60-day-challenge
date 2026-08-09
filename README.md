# ABTalks

## 60-Day Student Developer Challenge Platform

ABTalks is a structured student developer platform designed around a 60-day coding and building journey.

The platform transforms daily coding practice into a measurable and visible development experience. Students can work through daily challenges, track their progress, maintain a development streak, document completed builds, collect achievements, and maintain a personal developer profile that represents their journey.

> **Learn. Build. Document. Prove. Progress.**

---

## Table of Contents

- [Overview](#overview)
- [Problem](#problem)
- [Solution](#solution)
- [Core Experience](#core-experience)
- [Key Features](#key-features)
- [Application Architecture](#application-architecture)
- [Navigation & UX](#navigation--ux)
- [Profile Experience](#profile-experience)
- [Challenge Experience](#challenge-experience)
- [Progress & Streak System](#progress--streak-system)
- [Build History & Proof of Work](#build-history--proof-of-work)
- [Achievements](#achievements)
- [Design System](#design-system)
- [Interaction & Motion](#interaction--motion)
- [Responsive Experience](#responsive-experience)
- [Accessibility](#accessibility)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Configuration](#environment-configuration)
- [Production Build](#production-build)
- [AI-Assisted Development](#ai-assisted-development)
- [Repository](#repository)
- [Deployment](#deployment)
- [Hackathon Submission](#hackathon-submission)
- [Project Status](#project-status)
- [Product Principles](#product-principles)
- [Documentation](#documentation)

---

## Overview

ABTalks is built around the idea that consistent development comes from having a clear structure, visible progress, and tangible outcomes.

Instead of treating coding challenges as isolated exercises, ABTalks connects each daily task to a larger 60-day development journey.

The platform brings together:

- Daily development challenges
- Student progress tracking
- Coding streaks
- Challenge workspaces
- Build history
- Proof of work
- Achievement milestones
- Developer profiles
- Structured navigation

The result is a single environment where students can understand what they need to build, track how far they have progressed, and maintain a record of what they have accomplished.

---

## Problem

Students often learn and build across disconnected environments.

A typical development journey may involve:

- Learning resources in one place
- Coding tasks somewhere else
- Projects stored in GitHub
- Progress tracked manually
- Achievements represented through certificates
- Professional work shared through social platforms

This fragmentation makes it difficult to maintain consistency and difficult to see the complete journey.

ABTalks addresses this by providing a structured interface around the complete challenge lifecycle:

**Challenge → Build → Proof → Progress → Achievement**

---

## Solution

ABTalks provides a dedicated digital environment for a 60-day development journey.

Each student receives a structured experience where they can:

1. Discover their current challenge.
2. Understand the objective and learning goals.
3. Work through the daily task.
4. Record or connect their proof of work.
5. Maintain their development streak.
6. Track their overall journey.
7. Review previous builds.
8. Unlock milestones.
9. Present their progress through a developer profile.

The platform is designed to make the student's development journey visible, structured, and actionable.

---

# Core Experience

## Daily Development

Each day represents a focused development challenge.

The challenge experience communicates the information required to understand and complete the task, including:

- Day number
- Challenge title
- Development track
- Description
- Learning objectives
- Estimated effort
- Requirements
- Proof-of-work requirements
- Completion state

The user can move from the challenge overview into a dedicated challenge experience rather than relying on a single long scrolling interface.

---

## Dashboard

The dashboard acts as the student's central workspace.

It provides an overview of the current state of the journey and highlights the most relevant next actions.

The dashboard can surface:

- Current challenge
- Today's mission
- Development streak
- Progress indicators
- Cohort information
- Achievements
- Next actions

The dashboard is designed around one primary question:

> **What should I work on next?**

---

# Key Features

## 1. 60-Day Challenge

A structured 60-day development journey divided into individual daily challenges.

Each challenge is treated as an independent experience within the larger journey.

---

## 2. Today's Mission

A dedicated experience for the student's current task.

It provides a focused view of:

- Today's challenge
- Objectives
- Estimated effort
- Proof requirements
- Current streak
- Completion state
- Next action

---

## 3. Progress Tracking

A dedicated progress experience visualizes the student's journey through the challenge.

Students can understand:

- Completed days
- Current day
- Upcoming challenges
- Completion percentage
- Streak
- Milestones

---

## 4. Developer Profile

A dedicated student profile provides a structured representation of the user's development identity.

Profile information can include:

- Profile image
- Banner
- Name
- Username
- Bio
- Developer headline
- Skills
- Interests
- External developer links
- Challenge progress
- Streak
- Build history
- Achievements

The profile is designed as a developer identity and progress overview rather than as a conventional social-media profile.

---

## 5. Build History

Completed development work can be represented through a dedicated build history.

Each build can communicate information such as:

- Challenge day
- Project title
- Technology
- Completion state
- GitHub reference
- LinkedIn reference
- Proof status

This allows students to revisit their development history instead of treating every completed challenge as an isolated activity.

---

## 6. Proof of Work

ABTalks treats tangible output as an important part of the learning process.

The platform supports the concept of connecting challenge completion with external evidence such as:

- GitHub repositories
- LinkedIn posts
- Build records

This creates a more meaningful record of development activity.

---

## 7. Achievements

Achievements represent important milestones throughout the journey.

Examples include:

- First Proof of Work
- Streak milestones
- Build milestones
- Challenge milestones
- Journey completion milestones

Achievement states are presented as part of the student's overall progress.

---

## 8. Student Account

The account experience provides access to:

- View Profile
- Edit Profile
- Settings
- Logout

Logout is treated as an explicit account action rather than being associated with the Home navigation.

---

# Application Architecture

ABTalks is structured as a multi-page web application rather than a single long scrolling page.

Major product experiences are separated into dedicated pages and routes.

```text
/
├── /about
├── /how-it-works
├── /challenge
├── /signin
├── /dashboard
├── /today
├── /day/:day
├── /progress
├── /builds
├── /achievements
├── /profile
├── /profile/edit
├── /settings
├── /help
├── /faq
├── /contact
└── fallback /404
```

The purpose of this architecture is to ensure that major product actions have clear destinations.

For example:

```text
Start Challenge
      ↓
Challenge Page

Today's Mission
      ↓
Today's Page

Start Build
      ↓
Individual Challenge

Progress
      ↓
Progress Page

Profile
      ↓
Profile Page

Edit Profile
      ↓
Profile Editing Page
```

This prevents the application from behaving like a collection of sections hidden inside a single scrolling page.

---

# Navigation & UX

The navigation system is designed around the student's primary workflow.

Primary navigation includes:

- Home
- Dashboard
- Today
- Progress
- Builds
- Achievements
- Profile

The interface also provides access to:

- Student account
- Streak
- Settings
- Help
- Contact
- FAQ

Navigation interactions use dedicated destinations instead of relying on scroll-to-section behavior for major product functions.

The account dropdown provides explicit account actions, including logout.

---

# Profile Experience

The profile experience is designed as a structured developer identity.

The profile hierarchy focuses on:

1. Student identity
2. Developer information
3. Skills and interests
4. Challenge progress
5. Build history
6. Achievements

Large sections are intentionally kept compact where possible.

Detailed experiences such as the complete 60-day journey, complete build history, and complete achievement collection are separated into their dedicated application pages.

This keeps the profile useful as an overview instead of turning it into a long information-heavy page.

---

# Challenge Experience

Each challenge is represented as an individual experience.

A challenge can contain:

- Day identifier
- Challenge title
- Track
- Description
- Learning objectives
- Requirements
- Estimated time
- Proof requirements
- Completion state

The interface is structured so that users can move naturally from:

```text
Dashboard
    ↓
Today's Mission
    ↓
Challenge
    ↓
Build
    ↓
Proof of Work
    ↓
Completion
```

---

# Progress & Streak System

The progress system provides a visual representation of the 60-day journey.

The journey distinguishes between different states such as:

- Completed
- Active
- Upcoming
- Missed
- Recovery

The streak system communicates consistency throughout the journey.

The interface uses progress and streak information as motivational feedback without allowing those elements to dominate the primary task experience.

---

# Build History & Proof of Work

Build history is designed to represent the student's actual development activity.

Rather than presenting a long collection of large cards, the interface uses structured information to make previous work easier to scan.

A build can connect:

```text
Challenge
   ↓
Project
   ↓
GitHub
   ↓
LinkedIn
   ↓
Proof
```

This creates a documented trail from the original challenge to the final output.

---

# Achievements

Achievements provide milestone-based recognition throughout the journey.

Achievement states include:

- Locked
- Available
- Unlocked
- Completed

The interface uses subtle visual feedback when milestones are reached.

The achievement system is designed to support the overall journey without becoming a distraction from the actual development work.

---

# Design System

ABTalks uses a light, product-oriented visual language.

## Primary Direction

The interface is built around:

- White and off-white surfaces
- Deep blue primary accents
- Dark neutral typography
- Subtle blue highlights
- Controlled borders
- Restrained shadows
- Structured spacing
- Rounded but purposeful surfaces

The visual system aims to feel modern without relying on excessive visual decoration.

---

## Background Treatment

A subtle architectural grid is used to give the white interface additional depth and structure.

The grid is intentionally low contrast so that it:

- Reinforces the technical identity
- Creates visual depth
- Provides subtle spatial structure
- Does not interfere with readability

---

## Ambient Lighting

A subtle cursor-responsive blue ambient effect adds depth to the interface on supported desktop environments.

The effect is intentionally restrained and does not interfere with:

- Text
- Controls
- Navigation
- Accessibility
- Content readability

---

# Interaction & Motion

Motion is used to communicate state and interaction rather than simply decorate the interface.

The product uses subtle feedback for:

- Navigation hover states
- Button interactions
- Dropdown transitions
- Page transitions
- Progress changes
- Achievement states
- Challenge completion
- Profile interactions

Hover states are designed to provide clear visual feedback while maintaining the existing layout dimensions.

Animations avoid excessive movement and are intended to support usability.

Where appropriate, reduced-motion preferences are respected.

---

# Responsive Experience

ABTalks is designed to work across different viewport sizes.

The layout accounts for:

- Desktop
- Laptop
- Tablet
- Mobile

Responsive behavior includes:

- Adaptive navigation
- Mobile navigation
- Flexible header layout
- Responsive cards
- Flexible content widths
- Touch-friendly controls
- Responsive spacing
- Content hierarchy adjustments

The interface avoids relying on fixed-width layouts that can cause:

- Horizontal overflow
- Clipped controls
- Overlapping elements
- Broken navigation
- Inaccessible account controls

---

# Accessibility

The interface follows practical accessibility and usability principles.

These include:

- Clear visual hierarchy
- Keyboard-friendly interactions
- Visible focus states
- Touch-friendly controls
- Clear interactive states
- Readable contrast
- Reduced-motion support
- Responsive layouts

Visual effects are treated as enhancements and are not required to understand or operate the application.

---

# Technology Stack

| Category                | Technology                 |
| ----------------------- | -------------------------- |
| Frontend                | React                      |
| Language                | TypeScript                 |
| Build Tool              | Vite                       |
| Package Manager         | npm                        |
| Styling                 | CSS                        |
| Version Control         | Git                        |
| Repository              | GitHub                     |
| Development Environment | Google AI Studio + VS Code |

The complete dependency configuration is available in `package.json`.

---

# Project Structure

```text
ABTalks/
│
├── assets/
│   └── .aistudio/
│
├── src/
│   ├── components/
│   │   ├── auth/
│   │   ├── challenge/
│   │   ├── dashboard/
│   │   ├── footer/
│   │   ├── landing/
│   │   ├── navigation/
│   │   ├── pages/
│   │   ├── profile/
│   │   │   └── edit/
│   │   └── ui/
│   │
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   ├── types/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── .env.example
├── .gitignore
├── index.html
├── metadata.json
├── package.json
├── package-lock.json
├── PROMPTS.md
├── README.md
├── tsconfig.json
└── vite.config.ts
```

The codebase is organized around reusable components and dedicated product experiences.

The structure separates:

- Application pages
- Navigation
- Authentication-related components
- Challenge experiences
- Profile components
- Dashboard components
- Footer components
- UI utilities
- Data
- Hooks
- Shared application logic
- Type definitions

---

# Getting Started

## Prerequisites

Make sure the following are installed:

- Node.js
- npm
- Git

---

## Clone the Repository

```bash
git clone https://github.com/raJEEv02kr/abtalks-60-day-challenge.git
cd abtalks-60-day-challenge
```

---

## Install Dependencies

```bash
npm install
```

---

## Start the Development Server

```bash
npm run dev
```

The application will be available through the local Vite development URL.

Typically:

```text
http://localhost:5173
```

---

# Environment Configuration

Environment-specific configuration should not be committed to the repository.

The project provides an example configuration file:

```text
.env.example
```

If environment variables are required for local development, create a local environment file:

```bash
cp .env.example .env
```

Add the required values locally.

Never commit:

- API keys
- Authentication secrets
- Private credentials
- Production secrets

The `.gitignore` configuration is set up to prevent environment files and other local development artifacts from being committed.

---

# Production Build

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

The production build is generated in:

```text
dist/
```

The `dist/` directory is excluded from version control because it is generated during the build process.

---

# AI-Assisted Development

ABTalks was developed through an iterative AI-assisted development workflow.

Google AI Studio and Gemini were used as development collaborators throughout the implementation process.

AI assistance was applied across areas including:

- Product structure
- UI architecture
- Component development
- Page creation
- Navigation
- Routing
- UX refinement
- Responsive behavior
- Profile design
- Challenge experience
- Progress visualization
- Interaction design
- Motion refinement
- Debugging
- Visual iteration

The project was not developed from a single generated output.

The implementation followed an iterative workflow:

```text
Requirement
    ↓
Initial Implementation
    ↓
Run & Inspect
    ↓
Identify UX / UI Issue
    ↓
Targeted Development Instruction
    ↓
Implementation
    ↓
Testing
    ↓
Refinement
```

This process was used throughout the development of the platform.

The major AI-assisted development instructions and iterations are documented separately in:

[`PROMPTS.md`](./PROMPTS.md)

---

# Repository

The complete source code is publicly available on GitHub.

**Repository:**

https://github.com/raJEEv02kr/abtalks-60-day-challenge

The repository contains the application source, configuration, documentation, and AI development log required for the project submission.

---

# Deployment

The application is intended to be deployed as a publicly accessible web application for the hackathon submission.

Once production deployment is configured, the live application URL will be listed below.

**Live Application:**

(https://abtalks-60-day-challenge-black.vercel.app/)

The deployed application will provide the production version of the ABTalks experience.

---

# Hackathon Submission

ABTalks is being submitted as a redesign and product experience for the ABTalks problem statement.

The submission includes:

- Public source repository
- Functional web application
- AI-assisted development log
- Product documentation

## Submission Resources

| Resource         | Location                                               |
| ---------------- | ------------------------------------------------------ |
| Source Code      | https://github.com/raJEEv02kr/abtalks-60-day-challenge |
| Live Application | https://abtalks-60-day-challenge-black.vercel.app/`    |
| AI Usage Log     | [`PROMPTS.md`](./PROMPTS.md)                           |

---

# Project Status

**Status:** Hackathon Submission — Active Development

The current implementation focuses on delivering a complete, interactive student developer platform with:

- Structured 60-day challenge experience
- Dedicated application pages
- Student dashboard
- Today's mission
- Progress tracking
- Streak system
- Developer profile
- Profile editing
- Build history
- Achievements
- Responsive navigation
- Account interactions
- Interactive UI
- Motion and micro-interactions
- Responsive layouts

---

# Product Principles

## Progress should be visible

Students should always understand where they are in the 60-day journey.

## Every action should have a destination

Major interactions should lead to clear experiences rather than ambiguous scroll-based behavior.

## Building should produce evidence

Completed challenges should be connected to tangible work and proof whenever possible.

## Consistency should be measurable

The streak and progress systems help students understand their consistency throughout the challenge.

## Design should support the task

Visual effects, animation, and decoration should enhance the experience without distracting from the work.

## The platform should feel like a product

ABTalks is designed as a complete web platform rather than a collection of isolated screens.

---

# Documentation

Additional project documentation:

- [`README.md`](./README.md) — Product and technical overview
- [`PROMPTS.md`](./PROMPTS.md) — AI-assisted development log

---

## ABTalks

**Learn. Build. Document. Prove. Progress.**
