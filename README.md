# Inventory System

This simple Node.js project provides a command-line inventory system for tracking multiple items. It allows you to add, remove, and list items with quantities and optional descriptions.

## Usage

```
node index.js <command> [options]
```

### Commands

- `add <name> [--quantity|-q n] [--description|-d text]`  
  Add a new item or increase the quantity of an existing one.
- `remove <name> [--quantity|-q n]`  
  Decrease the quantity of an item (or remove it completely if quantity drops to 0).
- `list`  
  Show all items currently in the inventory.
- `help`  
  Show the help message.

## Example

```bash
node index.js add apples -q 10 -d "Fresh fruit"
node index.js add oranges
node index.js list
node index.js remove apples -q 2
```

The inventory is persisted in `inventory.json` in the project root.

## Web Interface

You can also run a basic web server that exposes a graphical interface for managing the inventory:

```bash
npm run web # or npm start
```

Then open http://localhost:3000 in a browser. The page lets you add, remove, and view items via simple forms.

