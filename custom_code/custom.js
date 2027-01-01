/* qgis2web custom JavaScript. Loaded after the generated map scripts. */
// retouche ajoutée après l'export : virgule décimale dans les infobulles
map.on('popupopen', function (e) {
  e.popup.getElement().querySelectorAll('td').forEach(function (c) {
    if (/^\d+\.\d+$/.test(c.textContent.trim())) c.textContent = c.textContent.trim().replace('.', ',');
  });
});
