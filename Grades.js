var readlineSync = require('readline-sync')

var currentAverage = readlineSync.questionFloat('Enter your current average: ')

while (currentAverage < 0 || currentAverage > 100) {
    console.log('Invalid average.')
    currentAverage = readlineSync.questionFloat('Enter your current average: ')
}

function getLetterGrade(score) {
    if (score >= 90) {
        return 'A'
    } else if (score >= 80) {
        return 'B'
    } else if (score >= 70) {
        return 'C'
    } else if (score >= 60) {
        return 'D'
    } else {
        return 'F'
    }
}

var currentLetter = getLetterGrade(currentAverage)

console.log("Enter hypothetical final exam scores.")
console.log("Type -1 when you are done.")

var finalScore = readlineSync.questionFloat('Final exam score? ')

while (finalScore != -1) {
    if (finalScore < 0 || finalScore > 100) {
        console.log('Invalid final exam score.')
    } else {
        var finalAverage = (currentAverage * 0.75) + (finalScore * 0.25)
        var finalLetter = getLetterGrade(finalAverage)
        var result = ''

        if (finalAverage > currentAverage) {
            result = 'Improved'
        } else if (finalAverage < currentAverage) {
            result = 'Declined'
        } else {
            result = 'Stayed the same'
        }

        console.log('\nFinal Exam Score: ' + finalScore)
        console.log('Final Course Average: ' + finalAverage.toFixed(2))
        console.log('Letter Grade: ' + finalLetter)
        console.log('Status: ' + result + '\n')
    }

    finalScore = readlineSync.questionFloat('Final exam score? ')
}