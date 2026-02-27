const express = require('express');
const Inventory = require('./inventory');

const app = express();
const inventory = new Inventory();
const port = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));

// serve simple HTML
function renderPage(items) {
  const rows = items.map(i => `
    <tr>
      <td>${i.name}</td>
      <td>${i.quantity}</td>
      <td>${i.description}</td>
    </tr>`).join('');
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Inventory</title>
  <style>
    table { border-collapse: collapse; width: 100%; }
    th, td { border: 1px solid #ccc; padding: 8px; }
    form { margin: 1em 0; }
  </style>
</head>
<body>
  <h1>Inventory</h1>
  <table>
    <thead><tr><th>Name</th><th>Quantity</th><th>Description</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>

  <h2>Add / Update Item</h2>
  <form method="POST" action="/add">
    <input type="text" name="name" placeholder="Name" required />
    <input type="number" name="quantity" placeholder="Quantity" value="1" min="1" />
    <input type="text" name="description" placeholder="Description" />
    <button type="submit">Add</button>
  </form>

  <h2>Remove Item</h2>
  <form method="POST" action="/remove">
    <input type="text" name="name" placeholder="Name" required />
    <input type="number" name="quantity" placeholder="Quantity" value="1" min="1" />
    <button type="submit">Remove</button>
  </form>
</body>
</html>`;
}

app.get('/', (req, res) => {
  res.send(renderPage(inventory.listItems()));
});

app.post('/add', (req, res) => {
  try {
    const { name, quantity, description } = req.body;
    inventory.addItem({
      name,
      quantity: Number(quantity) || 1,
      description: description || ''
    });
  } catch (err) {
    console.error(err);
  }
  res.redirect('/');
});

app.post('/remove', (req, res) => {
  try {
    const { name, quantity } = req.body;
    inventory.removeItem(name, Number(quantity) || 1);
  } catch (err) {
    console.error(err);
  }
  res.redirect('/');
});

app.listen(port, () => {
  console.log(`Inventory web server running at http://localhost:${port}`);
});
