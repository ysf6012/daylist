# Daylist

A lightweight daily task planner that runs in your browser without a build step or account.

## Getting started

Open `index.html` in a modern browser. Add tasks, mark them complete, and delete them as needed. The progress bar updates automatically.

Tasks are stored in browser local storage. They stay on the current device and browser. Clearing browser data can remove them. Some browsers restrict storage for local files. If needed, serve the directory with `python -m http.server` and open the local address it prints.

## Tests

With Node.js 18 or later, run `node --test planner.test.js`.

## Contributing

Issues and pull requests are welcome. Include a description of the change and run the tests before submitting.

## License

MIT. See LICENSE.
