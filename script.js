// Background color changer
const bgColorPicker = document.getElementById('bg-color');
if (bgColorPicker) {
  bgColorPicker.addEventListener('input', () => {
    document.body.style.backgroundColor = bgColorPicker.value;
  });
}

// Font changer
const fontSelect = document.getElementById('font-select');
if (fontSelect) {
  fontSelect.addEventListener('change', () => {
    document.body.style.fontFamily = fontSelect.value;
  });
}
