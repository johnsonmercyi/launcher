const db = require('./dbConfig');

function fetchSchool() {
  return new Promise((resolve, reject) => {
    db.query('SELECT * FROM schools', (err, data) => {
      // console.log(data);
      if (err) {
        resolve({
          status: false,
          message: err.message
        });
      } else {
        resolve({
          status: true,
          message: data
        });
      }
    });
  });
}

// fetchSchool().then(data => console.log("DATA: ", data));

module.exports = {
  fetchSchool
};