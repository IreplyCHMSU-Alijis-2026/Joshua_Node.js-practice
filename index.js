#!/usr/bin/env node

const Inventory = require('./inventory');

// very basic argument parsing to avoid external dependencies
// usage: node index.js <command> [options]
// commands: add, remove, list

const inventory = new Inventory();
const [,, command, ...args] = process.argv;

function printHelp() {
  console.log(`Usage: inventory <command> [options]

Commands:
  add <name> [--quantity|-q n] [--description|-d text]   add or increase an item
  remove <name> [--quantity|-q n]                        remove or decrease an item
  list                                                   show all items
  help                                                   display this message
`);
}

function parseOptions(argList) {
  const opts = {};
  for (let i = 0; i < argList.length; i++) {
    const a = argList[i];
    if (a === '--quantity' || a === '-q') {
      opts.quantity = Number(argList[++i]) || 1;
    } else if (a === '--description' || a === '-d') {
      opts.description = argList[++i] || '';
    } else if (!opts.name) {
      opts.name = a;
    }
  }
  return opts;
}

switch (command) {
  case 'add': {
    const opts = parseOptions(args);
    if (!opts.name) {
      console.error('You must specify an item name.');
      process.exit(1);
    }
    try {
      inventory.addItem({
        name: opts.name,
        quantity: opts.quantity || 1,
        description: opts.description || ''
      });
      console.log(`Added ${opts.quantity || 1} x ${opts.name}`);
    } catch (err) {
      console.error(err.message);
    }
    break;
  }
  case 'remove': {
    const opts = parseOptions(args);
    if (!opts.name) {
      console.error('You must specify an item name.');
      process.exit(1);
    }
    try {
      inventory.removeItem(opts.name, opts.quantity || 1);
      console.log(`Removed ${opts.quantity || 1} x ${opts.name}`);
    } catch (err) {
      console.error(err.message);
    }
    break;
  }
  case 'list': {
    const items = inventory.listItems();
    if (items.length === 0) {
      console.log('Inventory is empty');
    } else {
      items.forEach((i) => {
        console.log(`${i.name} (x${i.quantity})${i.description ? ' - ' + i.description : ''}`);
      });
    }
    break;
  }
  case 'help':
  default:
    printHelp();
}
