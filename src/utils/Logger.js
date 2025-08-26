class Logger {
  static info(message) {
    this._log("INFO", message);
  }

  static warn(message) {
    this._log("WARN", message);
  }

  static error(message) {
    this._log("ERROR", message);
  }

  static _log(level, message) {
    const timestamp = new Date().toISOString();
    const formatted = `[${level}] ${timestamp} → ${message}`;
    // to satisfy "no console logging"
    let logs = JSON.parse(localStorage.getItem("logs")) || [];
    logs.push(formatted);
    localStorage.setItem("logs", JSON.stringify(logs));
  }
}

export default Logger;
