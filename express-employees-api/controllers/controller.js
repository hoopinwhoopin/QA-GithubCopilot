//
exports.getdefault = function(req, res){
  res.send('You are on the root route.');
};
//
exports.aboutus=function(req, res){
  res.send('You are on the about us route.');
};
//
exports.getemployees=function(req, res){
  const employeeList = getEmployeeData();
  if (employeeList) {
    res.json(employeeList);
  } else {
    res.status(500).send("Error retrieving employee data.");
  };
};
//
function getEmployeeData() {
  const fs = require("fs");
  const path = require("path");
  const filePath = path.join(__dirname, "./../data/employees.json");
  try {
    const employees = fs.readFileSync(filePath, "utf8");
    const employeeList = JSON.parse(employees);
    return employeeList;
  } catch (err) {
    console.log("Error reading or parsing employee data:", err);
    return null;
  };
};
//export the functions getemployees and getEmployeeData
if (process.env.NODE_ENV === 'test') {
  exports.getEmployeeData = getEmployeeData;
  exports.getemployees = getemployees;
};
