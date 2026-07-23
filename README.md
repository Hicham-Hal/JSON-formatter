# JSON Formatter CLI

A simple Node.js command-line tool that reads a JSON file and prints it
back out nicely formatted (pretty-printed) to the terminal.

Built as a practice project for reading files, parsing JSON, handling
invalid input, and producing clean output that can be redirected into
another file.

## Requirements

- Node.js (v18+ recommended)

## Usage

```bash
node json-formatter.js <path-to-json-file>
```

### Examples

Format a valid JSON file:

```bash
node json-formatter.js user.json
```

Output:

```json
{
  "name": "Ava",
  "role": "Developer",
  "skills": [
    "JavaScript",
    "Node.js"
  ]
}
```

Redirect formatted output into a new file:

```bash
node json-formatter.js user.json > formatted.json
```

## Error Handling

All errors are printed to `stderr` and the process exits with a
non-zero exit code.

| Scenario                     | Command                              | Output                                      |
|-------------------------------|---------------------------------------|----------------------------------------------|
| No file path provided          | `node json-formatter.js`             | `error: please provide a JSON file path`      |
| File does not exist            | `node json-formatter.js missing.json`| `error: could not read file: missing.json`    |
| File contains invalid JSON     | `node json-formatter.js broken.json` | `error: invalid JSON in file: broken.json`    |

## Test Files

- `user.json` — valid JSON, used to test successful formatting.
- `broken.json` — intentionally malformed JSON (missing closing `}`),
  used to test the invalid-JSON error path.

## How It Works

1. Reads the file path from `process.argv`.
2. Resolves it to an absolute path with `path.resolve`.
3. Reads the file contents asynchronously with `fs.promises.readFile`.
4. Parses the contents with `JSON.parse()`.
5. Pretty-prints the parsed value with `JSON.stringify(data, null, 2)`.
6. Catches and reports errors at each stage (missing arg, unreadable
   file, invalid JSON) with friendly messages on `stderr`.

## Project Structure

```
.
├── json-formatter.js   # CLI entry point
├── user.json           # valid JSON sample
├── broken.json          # invalid JSON sample (missing closing brace)
└── README.md
```

https://roadmap.sh/projects/nodejs-json-formatter