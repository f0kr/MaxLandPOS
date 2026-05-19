// In your main process (index.js)
const { app, BrowserWindow, ipcMain, shell } = require('electron');
const { join } = require('path');
const Database = require('better-sqlite3');
const { electronApp, optimizer, is } = require('@electron-toolkit/utils');

const iconPath = process.platform === 'win32'
  ? join(__dirname, '../renderer/src/assets/logo.ico')
  : process.platform === 'darwin'
  ? join(__dirname, '../renderer/src/assets/logo.icns')
  : join(__dirname, '../renderer/src/assets/logo.png');

let db;

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1360,
    height: 595,
    title: "MaxLand",
    resizable: false,
    show: false,
    autoHideMenuBar: true,
    icon: iconPath,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  });

  mainWindow.on('ready-to-show', () => {
    mainWindow.show();
  });

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url);
    return { action: 'deny' };
  });

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL']);
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'));
  }
}

app.whenReady().then(() => {
  electronApp.setAppUserModelId('com.electron');
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window);
  });

  // Initialize SQLite database (located in the user data folder)
  const dbPath = join(app.getPath('userData'), 'maxland.sqlite');
  db = new Database(dbPath);
  
  // Create tables if they don't exist.
  db.exec(`
    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      cost REAL,
      saleprice REAL,
      category TEXT,
      itemQuantity INTEGER,
      description TEXT,
      image TEXT
    );
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      image TEXT,
      quantitySold INTEGER DEFAULT 0
    );
  `);

  // IPC: Get all items (alias id as _id so that React code works unchanged)
  ipcMain.handle('get-items', () => {
    const stmt = db.prepare(`SELECT id as _id, name, cost, saleprice, category, itemQuantity, description, image FROM items`);
    return stmt.all();
  });

  // IPC: Create a new item
  ipcMain.handle('create-item', (event, item) => {
    const stmt = db.prepare(`
      INSERT INTO items (name, cost, saleprice, category, itemQuantity, description, image)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(item.name, item.cost, item.saleprice, item.category, item.itemQuantity, item.description, item.image);
    return result.lastInsertRowid;
  });

  // IPC: Update an item
  ipcMain.handle('update-item', (event, item) => {
    const stmt = db.prepare(`
      UPDATE items
      SET name = ?, cost = ?, saleprice = ?, category = ?, itemQuantity = ?, description = ?, image = ?
      WHERE id = ?
    `);
    const result = stmt.run(item.name, item.cost, item.saleprice, item.category, item.itemQuantity, item.description, item.image, item._id);
    return result.changes;
  });

  // IPC: Delete an item
  ipcMain.handle('delete-item', (event, id) => {
    const stmt = db.prepare(`DELETE FROM items WHERE id = ?`);
    const result = stmt.run(id);
    return result.changes;
  });

  // IPC: Get all categories (alias id as _id)
  ipcMain.handle('get-categories', () => {
    const stmt = db.prepare(`SELECT id as _id, name, image, quantitySold FROM categories`);
    return stmt.all();
  });

  // IPC: Create a new category
  ipcMain.handle('create-category', (event, category) => {
    const stmt = db.prepare(`
      INSERT INTO categories (name, image, quantitySold)
      VALUES (?, ?, ?)
    `);
    const result = stmt.run(category.name, category.image, category.quantitySold || 0);
    return result.lastInsertRowid;
  });

  // IPC: Update a category
  ipcMain.handle('update-category', (event, category) => {
    const stmt = db.prepare(`
      UPDATE categories
      SET name = ?, image = ?, quantitySold = ?
      WHERE id = ?
    `);
    const result = stmt.run(category.name, category.image, category.quantitySold, category._id);
    return result.changes;
  });

  // IPC: Update item quantities after a sale
  ipcMain.handle('update-quantities', (event, items) => {
    const stmt = db.prepare(`UPDATE items SET itemQuantity = itemQuantity - ? WHERE id = ?`);
    const update = db.transaction((items) => {
      for (const item of items) {
        stmt.run(item.userQuantity, item._id);
      }
    });
    update(items);
    return true;
  });

  // IPC: Update category sales (add sold quantity to quantitySold)
  ipcMain.handle('update-category-sales', (event, categoryData) => {
    const stmt = db.prepare(`UPDATE categories SET quantitySold = quantitySold + ? WHERE id = ?`);
    const update = db.transaction((data) => {
      for (const cat of data) {
        stmt.run(cat.soldQuantity, cat._id);
      }
    });
    update(categoryData);
    return true;
  });

  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
