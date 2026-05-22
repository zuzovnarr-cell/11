const express = require('express');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Задание 1
app.get('/', (req, res) => res.send('Добро пожаловать в Express сервер!'));

// Задание 2
app.get('/user/:id', (req, res) => res.json({ 
  userId: req.params.id,
  timestamp: new Date().toISOString()
}));

// Задание 3
app.get('/book/:author/:title', (req, res) => res.json({ 
  authorName: req.params.author, 
  bookTitle: req.params.title,
  info: `Книга "${req.params.title}" автора ${req.params.author}`
}));

// Задание 4
app.get('/search', (req, res) => res.json({ 
  searchQuery: req.query.q || null, 
  resultLimit: req.query.limit || 10,
  page: req.query.page || 1
}));

// Задание 5
app.post('/echo', (req, res) => res.json({ 
  receivedData: req.body,
  timestamp: new Date().toISOString()
}));

// Задание 6
app.post('/form', (req, res) => res.json({ 
  formData: req.body,
  receivedAt: new Date().toISOString()
}));

// Задание 7
app.route('/data')
  .get((req, res) => res.json({ method: 'GET', message: 'Получение данных' }))
  .post((req, res) => res.json({ method: 'POST', data: req.body, message: 'Данные сохранены' }));

// Задание 8
app.get('/check/:number', (req, res) => {
  const num = parseInt(req.params.number);
  if (isNaN(num)) return res.status(400).json({ error: 'Некорректное число' });
  res.json({ 
    number: num,
    result: num % 2 ? 'нечетное' : 'четное',
    type: 'integer'
  });
});

// Задание 9
app.post('/analyze', (req, res) => {
  const { text, numbers } = req.body;
  if (typeof text !== 'string' || !Array.isArray(numbers)) 
    return res.status(400).json({ error: 'Неверный формат данных' });
  
  const sum = numbers.reduce((a, b) => a + b, 0);
  res.json({
    textLength: text.length,
    textCharacters: text.split('').length,
    sumNumbers: sum,
    averageValue: numbers.length ? +(sum / numbers.length).toFixed(2) : 0,
    numbersCount: numbers.length
  });
});

// Задание 10
app.get('/calc/:op/:a/:b', (req, res) => {
  const { op, a, b } = req.params;
  const [x, y] = [parseFloat(a), parseFloat(b)];
  if (isNaN(x) || isNaN(y)) return res.status(400).json({ error: 'Неверные числа' });
  
  const operations = {
    add: { result: x + y, sign: '+' },
    subtract: { result: x - y, sign: '-' },
    multiply: { result: x * y, sign: '×' },
    divide: { result: y !== 0 ? x / y : null, sign: '÷' },
    power: { result: Math.pow(x, y), sign: '^' },
    modulo: { result: x % y, sign: '%' }
  };
  
  const opName = op.toLowerCase();
  if (!(opName in operations)) return res.status(400).json({ error: 'Операция не поддерживается' });
  if (opName === 'divide' && y === 0) return res.status(400).json({ error: 'Деление на ноль невозможно' });
  
  const calc = operations[opName];
  res.json({ 
    expression: `${x} ${calc.sign} ${y}`,
    result: calc.result,
    operation: opName
  });
});

// Дополнительный маршрут для проверки статуса
app.get('/health', (req, res) => res.json({ 
  status: 'OK', 
  uptime: process.uptime(),
  timestamp: new Date().toISOString()
}));

app.listen(3000, () => console.log('🚀 Сервер запущен на порту 3000'));