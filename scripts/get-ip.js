const os = require('os');

function getLocalIP() {
  const interfaces = os.networkInterfaces();
  
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      // Skip internal (loopback) and non-IPv4 addresses
      if (iface.family === 'IPv4' && !iface.internal) {
        // Prefer non-virtual network adapters
        if (!name.includes('Virtual') && !name.includes('VMware') && !name.includes('VirtualBox')) {
          return iface.address;
        }
      }
    }
  }
  
  // Fallback to any IPv4 address
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  
  return 'localhost';
}

const ip = getLocalIP();
console.log('\n📱 To access from your iPhone:');
console.log(`   http://${ip}:3000\n`);
console.log('📋 Make sure:');
console.log('   1. Your iPhone and computer are on the same WiFi');
console.log('   2. Windows Firewall allows Node.js (if prompted)');
console.log('   3. You can add it to Home Screen for app-like experience!\n');

