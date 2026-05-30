
// Задача 1: Калькулятор 
// Создайте простой калькулятор с четырьмя операциями (+, -, *, /). Должно быть два 
// поля для ввода чисел, кнопки для операций и место для отображения результата. 
// Подсказка: Используйте parseFloat() для преобразования строк в числа. 

// Сохраняем ссылку на HTML-элемент в переменную
const num_1 = document.getElementById('int_1')
const num_2 = document.getElementById('int_2')
const btnPlus = document.getElementById('btnPlus')
const btnMinus = document.getElementById('btnMinus')
const btnDelit = document.getElementById('btnDelit')
const btnMultiply = document.getElementById('btnMultiply')
const result = document.getElementById('result')
const clear = document.getElementById('clear')

// Сложение :
btnPlus.addEventListener('click', function () { // назначение функции при клике на кнопку +
          // проверка пустых полей
    if (num_1.value === '' || num_2.value === '') {
        result.textContent = 'Введите оба числа'
        return
    }
    const a = parseFloat(num_1.value)
    const b = parseFloat(num_2.value)
    const sum = a + b
    result.textContent = sum
    
})

// Вычитание :
btnMinus.addEventListener('click',function(){
          // проверка пустых полей
    if (num_1.value === '' || num_2.value === '') {
        result.textContent = 'Введите оба числа'
        return
    }
   const a = parseFloat(num_1.value)
    const b = parseFloat(num_2.value)
    const sum = a - b
    result.textContent = sum
})

// Умножение :
btnMultiply.addEventListener('click', function () { 
      // проверка пустых полей
    if (num_1.value === '' || num_2.value === '') {
        result.textContent = 'Введите оба числа'
        return
    }
    const a = parseFloat(num_1.value)
    const b = parseFloat(num_2.value)
    const sum = a * b
    result.textContent = sum
    
})

// Деление : 
btnDelit.addEventListener('click', function () { 
          // сначала проверка пустых полей
    if (num_1.value === '' || num_2.value === '') {
        result.textContent = 'Введите оба числа'
        return
    }
    // ввод значений 
    const a = parseFloat(num_1.value)
    const b = parseFloat(num_2.value)

    // защита от деления на ноль
    if (b === 0) {
        result.textContent = 'На 0 делить нельзя!'
        return
    }
     
    //  результат в переменную
    const sum = a / b
    // результат в блок <div id="result"></div> 
    result.textContent = sum
    
    
})

// Очистить поля :
clear.addEventListener('click', function () {
  
    num_1.value = '' // пустая строка для очистки результата
    num_2.value = ''
    result.textContent = ''

})

