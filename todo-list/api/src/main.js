const { createServer } = require('./server');

const PORT = process.env.PORT || 4000;

createServer().listen(PORT, () => {
  console.log(`todo-list api escuchando en http://localhost:${PORT}`);
});
