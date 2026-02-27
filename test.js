const Inventory = require('./inventory');

// very basic smoke tests for inventory logic
const inv = new Inventory();

// clear previous contents
inv.items = [];
inv.save();

inv.addItem({name: 'widget', quantity: 5});
console.assert(inv.listItems().length === 1, 'should have one item');
console.assert(inv.listItems()[0].quantity === 5, 'quantity should be 5');
inv.addItem({name: 'widget', quantity: 3});
console.assert(inv.listItems()[0].quantity === 8, 'quantity should accumulate');

inv.removeItem('widget', 4);
console.assert(inv.listItems()[0].quantity === 4, 'quantity should decrease');
inv.removeItem('widget', 4);
console.assert(inv.listItems().length === 0, 'item should be removed when quantity reaches zero');

console.log('All tests passed.');
