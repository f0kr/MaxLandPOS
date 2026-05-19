// preload/index.js
const { contextBridge, ipcRenderer } = require('electron');
const { electronAPI } = require('@electron-toolkit/preload');

contextBridge.exposeInMainWorld('electron', electronAPI);
contextBridge.exposeInMainWorld('database', {
  getItems: () => ipcRenderer.invoke('get-items'),
  createItem: (item) => ipcRenderer.invoke('create-item', item),
  updateItem: (item) => ipcRenderer.invoke('update-item', item),
  deleteItem: (id) => ipcRenderer.invoke('delete-item', id),
  getCategories: () => ipcRenderer.invoke('get-categories'),
  createCategory: (category) => ipcRenderer.invoke('create-category', category),
  updateCategory: (category) => ipcRenderer.invoke('update-category', category),
  updateQuantities: (items) => ipcRenderer.invoke('update-quantities', items),
  updateCategorySales: (data) => ipcRenderer.invoke('update-category-sales', data),
});
