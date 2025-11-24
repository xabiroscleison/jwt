var jwt = require('jsonwebtoken');

jwt.sign({
  aplicativo: 'BANCO_XPTO',
  modulo: 'HOME',
  segmeto:'CLIENTE_X',
  versaoApp: '100.0'
}, 'SECRET', { expiresIn: '1h' });

console.log('token: ',token);

try {
    var decoded = jwt.verify(token, 'SECRET');
    console.log('decoded: ', decoded);
} catch (error) {
    console.log('ERROR: ', error);
}
