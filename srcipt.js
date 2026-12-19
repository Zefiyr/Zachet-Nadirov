var equipment = [
    { name: 'Видеокамера', code: 'V-01', category: 'Видео', available: true, description: 'Снимает видео.' },
    { name: 'Штатив', code: 'V-02', category: 'Видео', available: true, description: 'Штатив для съёмки.' },
    { name: 'Рекордер', code: 'U-03', category: 'Аудио', available: false, description: 'Записывает звук на карту памяти.' },
    { name: 'Микрофон', code: 'U-04', category: 'Аудио', available: true, description: 'Петличный микрофон.' },
    { name: 'Софтбокс', code: 'L-05', category: 'Свет', available: false, description: 'Даёт мягкий свет.' }
  ];
  
  var catSelect = document.getElementById('catal');
  var availBox = document.getElementById('ava');
  var catalogBox = document.getElementById('catalog');
  var btnNames = document.getElementById('btnNames');
  var namesBox = document.getElementById('names');
  var codeInput = document.getElementById('codeInput');
  var btnFind = document.getElementById('btnF');
  var searchOut = document.getElementById('search');
  
  var currentList = equipment;
  
  function render() {
    var selectedCat = catSelect.value;
    var onlyAvail = availBox.checked;
  
    currentList = equipment.filter(function(item) {
      var okCat = (selectedCat === 'Все категории') || (item.category === selectedCat);
      var okAvail = !onlyAvail || item.available;
      return okCat && okAvail;
    });
  
    if (currentList.length === 0) {
      catalogBox.innerHTML = 'Оборудование не найдено';
      return;
    }
  
    var html = '';
    for (var i = 0; i < currentList.length; i++) {
      var el = currentList[i];
      var status = el.available ? 'В наличии' : 'Выдано';
      html += '<div class="row">' +
        '<span><b>' + el.name + '</b></span>' +
        '<span>' + el.code + '</span>' +
        '<span>' + el.category + '</span>' +
        '<span>' + status + '</span>' +
        '</div>';
    }
    catalogBox.innerHTML = html;
  }
  
  catSelect.onchange = render;
  availBox.onchange = render;
  
  btnNames.onclick = function() {
    if (currentList.length === 0) {
      namesBox.innerHTML = 'Оборудование не найдено';
      return;
    }
    var arr = currentList.map(function(item) {
      return item.name;
    });
    namesBox.innerHTML = arr.join(', ');
  };
  
  btnFind.onclick = function() {
    var val = codeInput.value;
    var item = equipment.find(function(x) {
      return x.code === val;
    });
  
    if (!item) {
      searchOut.innerHTML = 'Предмет с таким кодом не найден';
    } else {
      searchOut.innerHTML = '<b>' + item.name + '</b><br>' + item.description;
    }
  };
  
  render();