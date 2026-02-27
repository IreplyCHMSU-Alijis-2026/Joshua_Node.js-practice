const fs = require('fs');
const path = require('path');

// Simple inventory system that persists to a JSON file.
// The module exposes an Inventory class with methods to add, remove and list items.

const STORAGE_PATH = path.join(__dirname, 'inventory.json');

class Inventory {
  constructor() {
    this.items = [];
    this.load();
  }

  load() {
    try {
      if (fs.existsSync(STORAGE_PATH)) {
        const data = fs.readFileSync(STORAGE_PATH, 'utf8');
        this.items = JSON.parse(data);
      } else {
        this.items = [];
      }
    } catch (err) {
      console.error('Failed to load inventory, starting with an empty list.', err);
      this.items = [];
    }
  }

  save() {
    try {
      fs.writeFileSync(STORAGE_PATH, JSON.stringify(this.items, null, 2), 'utf8');
    } catch (err) {
      console.error('Failed to save inventory.', err);
    }
  }

  addItem(item) {
    if (!item || !item.name) {
      throw new Error('Item must have a name');
    }
    // if item exists update quantity, otherwise push
    const existing = this.items.find((i) => i.name === item.name);
    if (existing) {
      existing.quantity = (existing.quantity || 0) + (item.quantity || 1);
    } else {
      this.items.push({
        name: item.name,
        quantity: item.quantity || 1,
        description: item.description || ''
      });
    }
    this.save();
  }

  removeItem(name, count = 1) {
    const idx = this.items.findIndex((i) => i.name === name);
    if (idx === -1) {
      throw new Error(`Item '${name}' not found`);
    }

    const item = this.items[idx];
    item.quantity -= count;
    if (item.quantity <= 0) {
      this.items.splice(idx, 1);
    }
    this.save();
  }

  listItems() {
    return this.items.slice();
  }
}

module.exports = Inventory;
