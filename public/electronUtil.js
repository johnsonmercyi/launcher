const { exec, execSync, spawn, } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');
const http = require('http');
const { stdin, stderr } = require('process');
const { app } = require('electron');
const asar = require('asar');

const batchScript = {
  start: `@echo off
    if "%~1"=="payload" (
      netsh wlan start hostednetwork > "%temp%\\netsh_output.txt" 2>&1
      exit /b
    )

    echo %~nx0: elevating self
    set vbs=%temp%\\getadmin.vbs
    echo Set UAC = CreateObject("Shell.Application") > "%vbs%"
    echo UAC.ShellExecute "%~s0", "payload %~sdp0 %*", "", "runas", 1 >> "%vbs%"
    "%temp%\\getadmin.vbs"
    del "%temp%\\getadmin.vbs"`,
  
  start_xampp: `@echo off
    tasklist | findstr /i "xampp-control.exe" > nul
    if "%errorlevel%" neq "0" (
        start "" "C:\\xampp\\xampp-control.exe"
    )`,
}

const tracks = {
  laravelServerRunning: false,
  laravelChildProcess: null,
};

function startSystemHotspot() {
  let tempFilePath = null;

  return new Promise((resolve, reject) => {
    if (app.isPackaged) {
      const extractPath = app.getPath('temp');
      tempFilePath = path.join(extractPath, 'tempScript.bat');
      // asar.extractFile(app.getAppPath(), 'build/tempScript.bat', path.join(extractPath, 'tempScript.bat'));
    } else {
      tempFilePath = path.join(__dirname, 'tempScript.bat');
    }
    // Write the batch script to a separate file
    fs.writeFileSync(tempFilePath, batchScript.start);

    // Execute the batch file
    const child = spawn('cmd.exe', ['/c', tempFilePath]);

    let outputData = '';

    child.stdout.on('data', (data) => {
      const chunk = data.toString();
      outputData += chunk;
      console.log("stdout data output: ", data.toString());
      // resolve({
      //   status: false,
      //   response: data.toString()
      // });
    });

    child.stderr.on('data', (data) => {
      const errorOutput = data.toString();
      console.log("stderr data output: ", data.toString());
      resolve({
        status: false,
        response: errorOutput
      });
    });

    child.on('close', (code) => {
      // Read the netsh output file
      const outputFilePath = path.join(process.env.temp, 'netsh_output.txt');
      const output = fs.readFileSync(outputFilePath, 'utf8');

      console.log("On close output: ", output);
      if (output.startsWith(`The hosted network couldn't be started.`) && output.includes(`The group or resource is not in the correct state to perform the requested operation`)) {
        resolve({
          status: false,
          response: `This PC does not meet the required specifications to run the Microsoft Virtual Hotspot.`
        });
      } else {
        resolve({
          status: true,
          response: `Microsoft Virtual Hotspot started successfully!`
        });
      }


      fs.unlinkSync(tempFilePath); // Delete the temporary batch file after execution
      
    });
  });
}

function startXAMPP() {
  // Determine the path for the batch file based on the environment
  let tempBatchFile = null;

  console.log("trying to start xampp...");

  return new Promise((resolve, reject) => {
    if (app.isPackaged) {
      const extractPath = app.getPath('temp');
      tempBatchFile = path.join(extractPath, 'tempBatchFile.bat');
    } else {
      tempBatchFile = path.join(__dirname, 'tempBatchFile.bat');
    }

    // Write the batch script to a temporary file
    fs.writeFileSync(tempBatchFile, batchScript.start_xampp);

    // Execute the batch file using spawn
    const child = spawn('cmd', ['/c', tempBatchFile]);

    child.stdout.on('data', (data) => {
      // Handle stdout data if needed
      console.log(data.toString());
    });

    child.stderr.on('data', (data) => {
      // Handle stderr data if needed
      console.error(data.toString());
    });

    child.on('error', (error) => {
      console.error(`Error: ${error.message}`);
      resolve({
        status: false,
        message: error.message
      });
    });

    child.on('exit', (code) => {
      if (code === 0) {
        console.log('XAMPP started!');
        resolve({
          status: true,
          message: "XAMPP started!"
        });
      } else {
        console.error(`XAMPP failed to start with exit code: ${code}`);
        resolve({
          status: false,
          message: `XAMPP failed to start with exit code: ${code}`
        });
      }

      // Delete the temporary batch file after execution
      try {
        fs.unlinkSync(tempBatchFile);
        console.log('Temporary batch file deleted.');
      } catch (deleteError) {
        console.error(`Error deleting temporary batch file: ${deleteError.message}`);
      }
    });
  });
}

async function waitForXAMPP() {
  const maxAttempts = 10;
  const delayTime = 2000; // milliseconds
  let attempts = 0, started = false, outcome = {status: false, message: null};

  while (!started && attempts < maxAttempts) {
    started = isApacheAndMySQLRunning();
    await delay(delayTime);
    attempts++;
  }

  if (started) {
    outcome.status = true;
    outcome.message = "Xampp started";
  } else {
    outcome.status = false;
    outcome.message = attempts === maxAttempts ? "Required XAMPP services couldn't completely start within the specified time." : "XAMPP failed be start.";
  }
  console.log("Outcome: ", outcome);
  return outcome;
}

function isApacheAndMySQLRunning() {
  try {
    const taskListOutput = execSync('tasklist', { encoding: 'utf8' });
    const apacheRunning = taskListOutput.includes('httpd.exe') || taskListOutput.includes('apache.exe');
    const mysqlRunning = taskListOutput.includes('mysqld.exe'); // Update this with the actual MySQL process name if different

    return apacheRunning && mysqlRunning;
  } catch (error) {
    // Handle errors if needed (e.g., command execution error)
    console.error('Error checking Apache and MySQL processes:', error.message);
    return false;
  }
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function startLaravel(ipAddress) {
  return new Promise((resolve, reject)=> {
    const userDir = process.env.USERPROFILE || process.env.HOME;
    if (!fs.existsSync(userDir)) {
      resolve({
        status: false,
        message: "Application directory not found!"
      });
      return;
    }

    const laravelDir = path.join(userDir, 'AppData', 'Roaming', 'new_sms');
    const command = `cd "${laravelDir}" && php artisan serve --host=${ipAddress} --port=8001`;
    
    if (!tracks.laravelServerRunning) {
      tracks.laravelChildProcess = spawn(command, {
        shell: true,
      });
      
      tracks.laravelChildProcess.stdout.on('data', (data) => {
        tracks.laravelServerRunning = true;
        resolve({
          status: true,
          response: data.toString()
        });
      });
      
      tracks.laravelChildProcess.stderr.on('data', (data) => {
        tracks.laravelServerRunning = false;
        resolve({
          status: false,
          response: data.toString()
        });
      });

      tracks.laravelChildProcess.on('exit', (code) => {
        tracks.laravelChildProcess = null;
        tracks.laravelServerRunning = false;
        console.log(`Child process exited with code: ${code}`);
      });
    } else {
      resolve({
        status: true,
        response: "Server is already running"
      });
    }
  });
}

function stopLaravel() {
  return new Promise((resolve, reject) => {

    if (!tracks.laravelServerRunning) {
      resolve({
        status: true,
        response: "Server is not running"
      });
    }
    
    try {
      // For Windows, use taskkill to forcefully terminate the server
      const pid = tracks.laravelChildProcess.pid;
      execSync(`taskkill /F /T /PID ${pid}`);
    } catch (error) {
      // Ignore errors if the process has already been terminated
    }

    tracks.laravelChildProcess = null;
    tracks.laravelServerRunning = false;

    resolve({
      status: true,
      response: "Server stopped successfully"
    });

    console.log("Process killed!");
  });
}

function startBrowser(schoolId, ipAddress) {
  return new Promise((resolve, reject)=> {
    const command = `start chrome http://${ipAddress}:8001/schools/${schoolId}`;

    exec(command, (error, stdout, stderr) => {
      if (error) {
        resolve({
          status: false,
          response: error.message
        });
      } else {
        resolve({
          status: true,
          response: "Browser started"
        });
      }
    });
  });
}

function getIPv4Address() {
  return new Promise((resolve, reject) => {
    const interfaces = os.networkInterfaces();
    
    if (interfaces.hasOwnProperty('Wi-Fi')) {
      const wifiInterface = interfaces['Wi-Fi'];

      for (const entry of wifiInterface) {
        if (entry.family === 'IPv4' && !entry.internal) {
          resolve({
            status: true,
            message: 'Successful',
            ipAddress: entry.address,
            interfaceName: "Wi-Fi"
          });
          return;
        }
      }
    }
    resolve({
      status: false,
      message: 'No Wi-Fi connection found. Please ensure this PC is properly connected to a hotspot.'
    });
    return;
  });
}

// Example usage
// getIPv4Address()
// .then(({ ipAddress, interfaceName }) => {
//   console.log(`Current WLAN IPv4 Address: ${ipAddress}`);
//   console.log(`Interface Name: ${interfaceName}`);
// })
// .catch(error => {
//   console.error(error.message);
// });

// startBrowser().then(out => console.log(out));

module.exports = {
  startBrowser,
  startLaravel,
  stopLaravel,
  waitForXAMPP,
  delay,
  startXAMPP,
  startSystemHotspot,
  getIPv4Address
};