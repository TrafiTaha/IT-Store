const { spawn } = require('child_process');
const path = require('path');
const os = require('os');

// Determine the correct command based on the OS
const isWindows = os.platform() === 'win32';
const npmCmd = isWindows ? 'npm.cmd' : 'npm';

console.log('Starting backend and frontend servers...');

// Start the backend server
const backendProcess = spawn(npmCmd, ['start'], {
  cwd: path.join(__dirname, 'backend'),
  stdio: 'pipe',
  shell: true
});

// Start the frontend server
const frontendProcess = spawn(npmCmd, ['start'], {
  cwd: __dirname,
  stdio: 'pipe',
  shell: true
});

// Handle backend output
backendProcess.stdout.on('data', (data) => {
  console.log(`[Backend] ${data.toString().trim()}`);
});

backendProcess.stderr.on('data', (data) => {
  console.error(`[Backend Error] ${data.toString().trim()}`);
});

// Handle frontend output
frontendProcess.stdout.on('data', (data) => {
  console.log(`[Frontend] ${data.toString().trim()}`);
});

frontendProcess.stderr.on('data', (data) => {
  console.error(`[Frontend Error] ${data.toString().trim()}`);
});

// Handle process exit
backendProcess.on('close', (code) => {
  console.log(`Backend process exited with code ${code}`);
});

frontendProcess.on('close', (code) => {
  console.log(`Frontend process exited with code ${code}`);
});

// Handle script termination
process.on('SIGINT', () => {
  console.log('Stopping servers...');
  backendProcess.kill();
  frontendProcess.kill();
  process.exit();
});

console.log('Both servers are starting. Please wait...');
console.log('Press Ctrl+C to stop both servers.');
