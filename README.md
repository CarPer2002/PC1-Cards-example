# ChuckNorris Angular App (SI729 - Práctica Calificada 1)

## Summary
Web application that fetches one random joke per category from the ChuckNorris API and displays them in a responsive grid of Material cards.

## Features
- Toolbar with logo and title "ChuckNorris" (English UI).
- "All jokes information" view with a card per joke showing id, value and category.
- Footer with copyright and developer info.
- Uses Angular, TypeScript, Angular Material and HttpClient.
- Accessibility considerations: ARIA attributes, alt text for images.

## Project structure
Follow the `src/app/(ProyectoCarpeta)/` domain-driven directories:
- application/
- domain/
- infraestructure/
- presentation/
- shared/

## How to run
1. Ensure Node.js and Angular CLI installed.
2. `npm install`
3. `ng serve` or use WebStorm run configuration to run `ng serve`.
4. Open `http://localhost:4200`

## Author
20123456 Jhordi Carranza

## Notes
- Replace the student code in footer if needed.
- This project uses Angular Material components; import `MatToolbarModule`, `MatGridListModule`, `MatCardModule`, etc.
