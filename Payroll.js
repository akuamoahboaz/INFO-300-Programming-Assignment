var readlineSync = require('readline-sync')
var employees = []

for (var i = 0; i < 3; i++) {
    console.log('Enter info for employee ' + (i + 1))

    var name = readlineSync.question('Name? ')
    var wage = readlineSync.questionFloat('Hourly wage? ')
    var hours = readlineSync.questionFloat('Hours worked? ')

    while (wage <= 0) {
        console.log('Invalid wage.')
        wage = readlineSync.questionFloat('Hourly wage? ')
    }

    while (hours < 0 || hours > 80) {
        console.log('Invalid hours.')
        hours = readlineSync.questionFloat('Hours worked? ')
    }

    var regularHours = 0
    var overtimeHours = 0

    if (hours <= 40) {
        regularHours = hours
    } else {
        regularHours = 40
        overtimeHours = hours - 40
    }

    var regularPay = regularHours * wage
    var overtimePay = overtimeHours * wage * 1.5
    var totalPay = regularPay + overtimePay

    var employee = {
        name: name,
        hours: hours,
        regularPay: regularPay,
        overtimePay: overtimePay,
        totalPay: totalPay
    }

    employees.push(employee)
}

var highest = employees[0]

for (var i = 1; i < employees.length; i++) {
    if (employees[i].totalPay > highest.totalPay) {
        highest = employees[i]
    }
}

console.log('\nPayroll Report')

for (var i = 0; i < employees.length; i++) {
    var e = employees[i]

    console.log('\nName: ' + e.name)
    console.log('Total Hours: ' + e.hours)
    console.log('Regular Pay: $' + e.regularPay.toFixed(2))
    console.log('Overtime Pay: $' + e.overtimePay.toFixed(2))
    console.log('Total Pay: $' + e.totalPay.toFixed(2))
}

console.log('\nHighest Paid Employee: ' + highest.name + ' ($' + highest.totalPay.toFixed(2) + ')') 
