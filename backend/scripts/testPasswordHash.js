const bcrypt = require('bcryptjs');

const testPassword = 'Admin@123';

bcrypt.genSalt(10, (err, salt) => {
  if (err) throw err;
  bcrypt.hash(testPassword, salt, (err, hash) => {
    if (err) throw err;
    console.log('Plain password:', testPassword);
    console.log('Hashed password:', hash);

    // Now test comparing the password with the hash
    bcrypt.compare(testPassword, hash, (err, isMatch) => {
      if (err) throw err;
      console.log('Password match:', isMatch);
      process.exit(0);
    });
  });
});
