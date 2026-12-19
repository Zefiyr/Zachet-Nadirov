var equipment = [
    { name: 'Видеокамера', code: 'V-01', category: 'Видео', available: true, description: 'Снимает видео.' },
    { name: 'Штатив', code: 'V-02', category: 'Видео', avialable: true, description: 'Штатив для съемки.' },
    { name: 'Рекордер', code: 'A-03', category: 'Аудио', aviable: false, description: 'Записывает звук на карту памяти.' },
    { name: 'Микрофон', code: 'А-04', category: 'Аудио', available: true, description: 'Петличный микрофон.' },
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