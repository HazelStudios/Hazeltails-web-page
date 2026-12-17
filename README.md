# Hazeltails web page

The web page of [Hazeltails](https://github.com/HazelStudios/Hazeltails), made with Docusaurus: https://hazelstudios.github.io/Hazeltails-web-page/

## Development

Requires Node.js 20 or newer.

```
npm install
npm start
```

A push to `main` publishes the page.

## Art

The images in `static/img` come from the game. To export them again, with the game in the folder beside this one:

```
../Hazeltails/venv/Scripts/python.exe scripts/export_art.py ../Hazeltails
```

## License

- Code: [PolyForm Noncommercial 1.0.0](LICENSE)
- Art, in `static/img`: [CC BY-NC-SA 4.0](LICENSE-ASSETS)
- Press Start 2P font: [SIL Open Font License 1.1](static/fonts/OFL.txt)
